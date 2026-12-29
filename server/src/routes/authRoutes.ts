import express from 'express';
import { register, login, getMe, getUsers, forgotPassword } from '../controllers/authController.js';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/auth/register', register);
router.post('/auth/login', login);
router.post('/auth/forgot-password', forgotPassword);
router.get('/auth/me', authenticateToken, getMe);
router.get('/auth/users', authenticateToken, authorizeRole(['admin']), getUsers);

export default router;
