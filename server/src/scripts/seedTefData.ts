import { tefModelExams } from '../../../src/data/examData.js';
import pool from '../config/db.js';

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    for (const exam of tefModelExams) {
      // Insert Exam
      const examRes = await client.query(
        'INSERT INTO exams (title, description, language, exam_type) VALUES ($1, $2, $3, $4) RETURNING id',
        [exam.title, exam.description, 'French', 'TEF Canada']
      );
      const examId = examRes.rows[0].id;

      for (let i = 0; i < exam.sections.length; i++) {
        const section = exam.sections[i];
        // Insert Section
        const sectionRes = await client.query(
          'INSERT INTO sections (exam_id, title, section_type, duration, order_index) VALUES ($1, $2, $3, $4, $5) RETURNING id',
          [examId, section.title, section.id, section.duration, i]
        );
        const sectionId = sectionRes.rows[0].id;

        for (let j = 0; j < section.questions.length; j++) {
          const q = section.questions[j];
          // Insert Question
          await client.query(
            'INSERT INTO questions (section_id, text, question_type, options, correct_answer, audio_url, image_url, passage, order_index) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
            [
              sectionId,
              q.text,
              q.type === 'multiple-choice' ? 'multiple-choice' : q.type,
              q.options ? JSON.stringify(q.options) : null,
              q.correctAnswer,
              q.audioUrl,
              q.image,
              q.passage,
              j
            ]
          );
        }
      }
    }

    await client.query('COMMIT');
    console.log('TEF Canada data seeded successfully');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error('Error seeding data:', e);
  } finally {
    client.release();
    process.exit();
  }
}

seed();
