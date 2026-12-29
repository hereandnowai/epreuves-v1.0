import bcrypt from 'bcrypt';
import pool from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const resetAndSeedAdmin = async () => {
  const email = 'admin@epreuves.com';
  const password = 'AdminPassword123!';
  const fullName = 'Administrator';
  const role = 'admin';

  try {
    console.log('Resetting users table...');
    // Delete all users
    await pool.query('TRUNCATE TABLE users CASCADE');
    
    console.log('Creating admin user...');
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert admin
    await pool.query(
      'INSERT INTO users (email, password, full_name, role) VALUES ($1, $2, $3, $4)',
      [email, hashedPassword, fullName, role]
    );

    console.log('SUCCESS: All users deleted and new admin created.');
    console.log('-----------------------------------');
    console.log('Username (Email):', email);
    console.log('Password:', password);
    console.log('-----------------------------------');
    process.exit(0);
  } catch (error) {
    console.error('Error resetting and seeding admin:', error);
    process.exit(1);
  }
};

resetAndSeedAdmin();
