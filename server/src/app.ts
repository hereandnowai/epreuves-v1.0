import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import examRoutes from './routes/examRoutes.js';
import authRoutes from './routes/authRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';

dotenv.config();

const app: Application = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/language-exams/api/v1', authRoutes);
app.use('/language-exams/api/v1/assignments', assignmentRoutes);
app.use('/language-exams/api/v1', examRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Language Exam API is running' });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

// 404 handler
app.use((req, res) => {
  console.log(`404 at: ${req.method} ${req.url}`);
  res.status(404).json({ error: 'Not Found', path: req.url });
});

export default app;
