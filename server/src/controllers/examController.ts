import { Request, Response } from 'express';
import pool from '../config/db.js';

export const getAllExams = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    let query = 'SELECT * FROM exams ORDER BY created_at DESC';
    let params: any[] = [];

    if (user && user.role === 'participant') {
      // Show the latest assignment per exam.
      // One-time access is enforced per assignment window:
      // - If a result exists AFTER (or at) the assignment time, that attempt is done.
      // - If admin re-assigns later, student should see it again.
      query = `
        WITH latest_assignment AS (
          SELECT DISTINCT ON (a.exam_id)
            a.id,
            a.exam_id,
            a.assigned_at,
            a.status
          FROM assignments a
          WHERE a.user_id = $1
            AND a.status IN ('assigned', 'in-progress')
          ORDER BY a.exam_id, a.assigned_at DESC
        ),
        last_result AS (
          SELECT exam_id, MAX(created_at) AS last_result_at
          FROM results
          WHERE user_id = $1
          GROUP BY exam_id
        )
        SELECT e.*, la.id AS assignment_id, la.assigned_at, la.status AS assignment_status
        FROM latest_assignment la
        JOIN exams e ON e.id = la.exam_id
        LEFT JOIN last_result lr ON lr.exam_id = la.exam_id
        WHERE lr.last_result_at IS NULL OR lr.last_result_at < la.assigned_at
        ORDER BY la.assigned_at DESC
      `;
      params = [user.id];
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching exams:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getExamById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = (req as any).user;

  try {
    // Check if user is assigned to this exam and it's not completed
    if (user && user.role === 'participant') {
      const assignmentCheck = await pool.query(
        `SELECT id, status, assigned_at
         FROM assignments
         WHERE user_id = $1 AND exam_id = $2::integer
         ORDER BY assigned_at DESC
         LIMIT 1`,
        [user.id, id]
      );

      if (assignmentCheck.rows.length === 0) {
        return res.status(403).json({ message: 'You are not assigned to this exam.' });
      }

      // Only allow entry if the latest assignment is currently active
      const latestAssignment = assignmentCheck.rows[0];
      if (latestAssignment.status === 'completed') {
        return res.status(403).json({ message: 'You have already completed this exam. Re-entry is not allowed unless reassigned.' });
      }

      // Block entry if there is a result created at/after this assignment time.
      // If admin reassigned later, allow access.
      const lastResult = await pool.query(
        `SELECT MAX(created_at) AS last_result_at
         FROM results
         WHERE user_id = $1 AND exam_id = $2::integer`,
        [user.id, id]
      );

      const lastResultAt = lastResult.rows?.[0]?.last_result_at ? new Date(lastResult.rows[0].last_result_at) : null;
      const assignedAt = latestAssignment.assigned_at ? new Date(latestAssignment.assigned_at) : null;

      if (lastResultAt && assignedAt && lastResultAt.getTime() >= assignedAt.getTime()) {
        return res.status(403).json({ message: 'You have already completed this assignment. Re-entry is not allowed unless reassigned.' });
      }
    }

    const examResult = await pool.query('SELECT * FROM exams WHERE id = $1::integer', [id]);
    if (examResult.rows.length === 0) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    const exam = examResult.rows[0];

    const sectionsResult = await pool.query(
      'SELECT * FROM sections WHERE exam_id = $1::integer ORDER BY order_index ASC',
      [id]
    );

    const sections = await Promise.all(
      sectionsResult.rows.map(async (section) => {
        const questionsResult = await pool.query(
          'SELECT * FROM questions WHERE section_id = $1 ORDER BY order_index ASC',
          [section.id]
        );
        return {
          ...section,
          questions: questionsResult.rows.map(q => ({
            ...q,
            options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options
          }))
        };
      })
    );

    res.json({ ...exam, sections });
  } catch (error) {
    console.error('Error in getExamById:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
