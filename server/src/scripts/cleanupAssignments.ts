/**
 * Cleanup Script: Remove all assignments and results from the database
 * Run this to reset the exam state for all students
 * 
 * Usage: npx ts-node src/scripts/cleanupAssignments.ts
 */

import pool from '../config/db';

async function cleanup() {
  try {
    console.log('Starting cleanup...\n');

    // Delete all results first (foreign key constraint)
    const resultsDeleted = await pool.query('DELETE FROM results RETURNING id');
    console.log(`✓ Deleted ${resultsDeleted.rowCount} result(s)`);

    // Delete all assignments
    const assignmentsDeleted = await pool.query('DELETE FROM assignments RETURNING id');
    console.log(`✓ Deleted ${assignmentsDeleted.rowCount} assignment(s)`);

    // Clear any cached exam answers from localStorage reminder
    console.log('\n⚠️  Remember: Students should clear their browser localStorage');
    console.log('   or use private/incognito mode for fresh exam attempts.\n');

    console.log('Cleanup completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Cleanup failed:', error);
    process.exit(1);
  }
}

cleanup();
