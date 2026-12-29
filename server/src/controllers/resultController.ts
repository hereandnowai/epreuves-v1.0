import { Request, Response } from 'express';
import pool from '../config/db.js';

export const saveResult = async (req: Request, res: Response) => {
  const { examId, answers, score, level, aiFeedback } = req.body;
  const userId = (req as any).user.id;

  try {
    // Check if a result already exists for this user and exam that is still pending
    const existingResult = await pool.query(
      'SELECT id FROM results WHERE user_id = $1 AND exam_id = $2::integer AND status = \'pending\' ORDER BY created_at DESC LIMIT 1',
      [userId, examId]
    );

    // Auto-grading logic for Reading and Listening
    let finalScore = score || 0;
    
    // Fetch all questions for this exam to compare answers (including points)
    const questionsResult = await pool.query(`
      SELECT q.id, q.correct_answer, q.points, s.section_type, s.id as section_id, q.order_index
      FROM questions q
      JOIN sections s ON q.section_id = s.id
      WHERE s.exam_id = $1::integer
      ORDER BY s.order_index, q.order_index
    `, [examId]);

    const questions = questionsResult.rows;
    let autoGradedScore = 0;
    let correctCount = 0;

    console.log(`[Auto-grading] Exam ${examId} - Processing ${questions.length} questions`);
    console.log(`[Auto-grading] User answers:`, JSON.stringify(answers, null, 2));

    questions.forEach(q => {
      if (q.section_type === 'reading' || q.section_type === 'listening') {
        const answerKey = `${q.section_id}_${q.id}`;
        const userAnswer = answers[answerKey];
        const correctAnswer = q.correct_answer;
        const points = q.points || 1; // Default to 1 point if not specified
        
        if (userAnswer && correctAnswer) {
          const userAnswerNormalized = userAnswer.trim().toLowerCase();
          const correctAnswerNormalized = correctAnswer.trim().toLowerCase();
          
          if (userAnswerNormalized === correctAnswerNormalized) {
            autoGradedScore += points;
            correctCount++;
            console.log(`[Auto-grading] ✓ Q${q.id} (${answerKey}): "${userAnswer}" = "${correctAnswer}" (+${points} pts)`);
          } else {
            console.log(`[Auto-grading] ✗ Q${q.id} (${answerKey}): "${userAnswer}" ≠ "${correctAnswer}"`);
          }
        } else if (!correctAnswer) {
          console.log(`[Auto-grading] ⚠ Q${q.id} (${answerKey}): No correct answer set in database`);
        } else {
          console.log(`[Auto-grading] ⚠ Q${q.id} (${answerKey}): No user answer provided`);
        }
      }
    });

    console.log(`[Auto-grading] Result: ${correctCount} correct, ${autoGradedScore} total points`);

    // Use the higher of the two or combine them
    const totalScore = Math.max(finalScore, autoGradedScore);

    let result;
    if (existingResult.rows.length > 0) {
      // Update existing pending result
      result = await pool.query(
        `UPDATE results 
         SET answers = $1, score = $2, level = $3, ai_feedback = $4, updated_at = CURRENT_TIMESTAMP
         WHERE id = $5
         RETURNING *`,
        [JSON.stringify(answers), totalScore, level, aiFeedback, existingResult.rows[0].id]
      );
    } else {
      // Create new result
      result = await pool.query(
        `INSERT INTO results (user_id, exam_id, answers, score, level, ai_feedback, status)
         VALUES ($1, $2::integer, $3, $4, $5, $6, 'pending')
         RETURNING *`,
        [userId, examId, JSON.stringify(answers), totalScore, level, aiFeedback]
      );
    }

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error saving result:', error);
    res.status(500).json({ error: 'Failed to save result' });
  }
};

export const getPendingResults = async (req: Request, res: Response) => {
  try {
    const results = await pool.query(
      `SELECT DISTINCT ON (r.id) 
              r.*, u.full_name as user_name, u.email, e.title as exam_title, 
              a.completed_at as submission_time
       FROM results r
       JOIN users u ON r.user_id = u.id
       JOIN exams e ON r.exam_id = e.id
       LEFT JOIN assignments a ON r.user_id = a.user_id AND r.exam_id = a.exam_id
       WHERE r.status = 'pending'
       ORDER BY r.id, a.assigned_at DESC`
    );
    
    // Sort by created_at desc after distinct
    const sortedResults = results.rows.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    res.json(sortedResults);
  } catch (error) {
    console.error('Error fetching pending results:', error);
    res.status(500).json({ error: 'Failed to fetch pending results' });
  }
};

export const getAllResults = async (req: Request, res: Response) => {
  try {
    const results = await pool.query(
      `SELECT DISTINCT ON (r.id) 
              r.*, u.full_name as user_name, u.email, e.title as exam_title, 
              a.completed_at as submission_time
       FROM results r
       JOIN users u ON r.user_id = u.id
       JOIN exams e ON r.exam_id = e.id
       LEFT JOIN assignments a ON r.user_id = a.user_id AND r.exam_id = a.exam_id
       ORDER BY r.id, a.assigned_at DESC`
    );
    
    const sortedResults = results.rows.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    res.json(sortedResults);
  } catch (error) {
    console.error('Error fetching all results:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
};

export const approveResult = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, adminFeedback } = req.body;

  try {
    const result = await pool.query(
      `UPDATE results 
       SET status = $1, admin_feedback = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3::integer
       RETURNING *`,
      [status, adminFeedback, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Result not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update result' });
  }
};

// Get student's own results (approved ones only for viewing, pending for status)
export const getMyResults = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;

  try {
    const results = await pool.query(
      `SELECT r.*, e.title as exam_title, e.exam_type
       FROM results r
       JOIN exams e ON r.exam_id = e.id
       WHERE r.user_id = $1
       ORDER BY r.created_at DESC`,
      [userId]
    );
    
    res.json(results.rows);
  } catch (error) {
    console.error('Error fetching user results:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
};
