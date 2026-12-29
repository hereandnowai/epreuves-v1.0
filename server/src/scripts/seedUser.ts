import pool from '../config/db.js';

const seedUser = async () => {
  try {
    await pool.query(
      `INSERT INTO users (email, password, role)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO NOTHING`,
      ['test@example.com', 'password123', 'participant']
    );
    console.log('Test user seeded');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding user:', error);
    process.exit(1);
  }
};

seedUser();
