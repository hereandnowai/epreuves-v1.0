import express from 'express';
import { 
  assignExam, 
  getAssignments, 
  deleteAssignment, 
  updateAssignmentStatus, 
  terminateAssignment 
} from '../controllers/assignmentController.js';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticateToken);

// Admin only routes
router.post('/', authorizeRole(['admin']), assignExam);
router.get('/', authorizeRole(['admin']), getAssignments);
router.delete('/:id', authorizeRole(['admin']), deleteAssignment);

// Participant routes
router.put('/status', updateAssignmentStatus);
router.post('/:examId/terminate', terminateAssignment);

export default router;
