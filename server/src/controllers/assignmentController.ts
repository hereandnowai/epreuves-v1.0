import { Request, Response } from 'express';
import pool from '../config/db.js';

export const assignExam = async (req: Request, res: Response) => {
  const { userId, examId } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO assignments (user_id, exam_id) VALUES ($1::integer, $2::integer) RETURNING *',
      [userId, examId]
    );
    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssignments = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT a.*, u.full_name as user_name, e.title as exam_title 
      FROM assignments a
      JOIN users u ON a.user_id = u.id
      JOIN exams e ON a.exam_id = e.id
    `);
    res.json(result.rows);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAssignment = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM assignments WHERE id = $1::integer', [id]);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAssignmentStatus = async (req: Request, res: Response) => {
  const { examId, status } = req.body;
  const userId = (req as any).user.id;

  try {
    const result = await pool.query(
      'UPDATE assignments SET status = $1, completed_at = CASE WHEN $1 = \'completed\' THEN CURRENT_TIMESTAMP ELSE completed_at END WHERE id = (SELECT id FROM assignments WHERE user_id = $2 AND exam_id = $3::integer AND status != \'completed\' ORDER BY assigned_at DESC LIMIT 1) RETURNING *',
      [status, userId, examId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Assignment not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error: any) {
    console.error('Error in updateAssignmentStatus:', error);
    res.status(500).json({ message: error.message });
  }
};

export const terminateAssignment = async (req: Request, res: Response) => {
  const { examId } = req.params;
  const userId = (req as any).user?.id;
  const reason = req.body?.reason || 'Terminated by system';

  // Handle missing user (e.g., from beacon requests)
  if (!userId) {
    console.log('Terminate request received without user context (likely beacon)');
    return res.status(200).json({ message: 'Termination signal received' });
  }

  try {
    // First, update the assignment status
    const updateResult = await pool.query(
      `UPDATE assignments 
       SET status = 'completed', completed_at = CURRENT_TIMESTAMP 
       WHERE id = (
         SELECT id FROM assignments 
         WHERE user_id = $1 AND exam_id = $2::integer AND status != 'completed' 
         ORDER BY assigned_at DESC LIMIT 1
       )
       RETURNING *`,
      [userId, examId]
    );
    
    // Check if a result already exists for this user and exam
    const resultCheck = await pool.query(
      'SELECT id FROM results WHERE user_id = $1 AND exam_id = $2::integer ORDER BY created_at DESC LIMIT 1',
      [userId, examId]
    );

    if (resultCheck.rows.length === 0) {
      // Create a new result marked as terminated
      await pool.query(
        `INSERT INTO results (user_id, exam_id, status, level, score, ai_feedback, answers) 
         VALUES ($1, $2::integer, 'pending', 'Terminated', 0, $3, '{}')`,
        [userId, examId, `Examen terminé automatiquement: ${reason}`]
      );
    }

    res.status(200).json({ message: 'Exam terminated successfully' });
  } catch (error: any) {
    console.error('Error terminating assignment:', error);
    res.status(500).json({ message: error.message });
  }
};
