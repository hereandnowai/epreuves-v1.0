import express from 'express';
import { getAllExams, getExamById } from '../controllers/examController.js';
import { evaluateSubmission } from '../controllers/aiController.js';
import { saveResult, getPendingResults, approveResult, getAllResults, getMyResults } from '../controllers/resultController.js';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticateToken);

router.get('/exams', getAllExams);
router.get('/exams/:id', getExamById);
router.post('/evaluate', evaluateSubmission);

// Result routes
router.post('/results', saveResult);
router.get('/results/my', getMyResults); // Student's own results
router.get('/results/all', authorizeRole(['admin']), getAllResults);
router.get('/results/pending', authorizeRole(['admin']), getPendingResults);
router.put('/results/:id/approve', authorizeRole(['admin']), approveResult);

export default router;

