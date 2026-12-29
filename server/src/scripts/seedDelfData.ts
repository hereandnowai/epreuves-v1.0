import pool from '../config/db.js';

async function seedDelf() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Insert Exam
    const examRes = await client.query(
      'INSERT INTO exams (title, description, language, exam_type) VALUES ($1, $2, $3, $4) RETURNING id',
      ['DELF B1 Tout Public - Exemple 1', 'Exemple de sujet pour le DELF B1 tout public.', 'French', 'DELF B1']
    );
    const examId = examRes.rows[0].id;

    // Section 1: Compréhension de l'oral
    const oralRes = await client.query(
      'INSERT INTO sections (exam_id, title, section_type, duration, order_index) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [examId, 'Compréhension de l\'oral', 'listening', 25, 0]
    );
    const oralId = oralRes.rows[0].id;

    // Oral Exercise 1
    const oralQ1 = [
      { text: 'Qu’est-ce que Célia va fêter ?', options: ['Son diplôme.', 'Son mariage.', 'Son anniversaire.'], correctAnswer: 'Son anniversaire.' },
      { text: 'Il y aura seulement quelques amis à la fête parce que...', options: ['la maison est petite.', 'beaucoup ne sont pas disponibles.', 'Célia veut avoir le temps de discuter avec chacun.'], correctAnswer: 'Célia veut avoir le temps de discuter avec chacun.' },
      { text: 'Lilian va arriver un peu plus tard parce qu’il...', options: ['va manger chez ses parents.', 'doit s’occuper de ses enfants.', 'travaille une partie du week-end.'], correctAnswer: 'travaille une partie du week-end.' },
      { text: 'Lilian accepte de venir à la fête parce qu’il...', options: ['adore la montagne.', 'est très proche de Célia.', 'souhaite découvrir la région.'], correctAnswer: 'adore la montagne.' },
      { text: 'Le repas de la fête sera préparé par...', options: ['Célia.', 'tout le monde.', 'un restaurateur.'], correctAnswer: 'un restaurateur.' },
      { text: 'Pour sa fête, Célia espère...', options: ['qu’il fera beau.', 'qu’elle aura un beau cadeau.', 'que tous ses amis viendront.'], correctAnswer: 'qu’il fera beau.' }
    ];

    for (let i = 0; i < oralQ1.length; i++) {
      await client.query(
        'INSERT INTO questions (section_id, text, question_type, options, correct_answer, order_index) VALUES ($1, $2, $3, $4, $5, $6)',
        [oralId, oralQ1[i].text, 'multiple-choice', JSON.stringify(oralQ1[i].options), oralQ1[i].correctAnswer, i]
      );
    }

    // Section 2: Compréhension des écrits
    const readingRes = await client.query(
      'INSERT INTO sections (exam_id, title, section_type, duration, order_index) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [examId, 'Compréhension des écrits', 'reading', 45, 1]
    );
    const readingId = readingRes.rows[0].id;

    // Section 3: Production écrite
    await client.query(
      'INSERT INTO sections (exam_id, title, section_type, duration, order_index) VALUES ($1, $2, $3, $4, $5)',
      [examId, 'Production écrite', 'writing', 45, 2]
    );

    // Section 4: Production orale
    await client.query(
      'INSERT INTO sections (exam_id, title, section_type, duration, order_index) VALUES ($1, $2, $3, $4, $5)',
      [examId, 'Production orale', 'speaking', 15, 3]
    );

    await client.query('COMMIT');
    console.log('DELF B1 data seeded successfully');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error('Error seeding DELF data:', e);
  } finally {
    client.release();
    process.exit();
  }
}

seedDelf();
