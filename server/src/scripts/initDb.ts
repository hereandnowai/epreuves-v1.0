import pool from '../config/db';
import fs from 'fs';
import path from 'path';

async function initDb() {
  const schemaPath = path.join(__dirname, '../models/schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');

  try {
    await pool.query(schema);
    console.log('Database tables initialized successfully');
  } catch (e) {
    console.error('Error initializing database:', e);
  } finally {
    process.exit();
  }
}

initDb();
