import { Request, Response } from 'express';
import { evaluateText } from '../services/aiService.js';

export const evaluateSubmission = async (req: Request, res: Response) => {
  const { text, prompt, examType } = req.body;

  if (!text || !prompt) {
    return res.status(400).json({ error: 'Text and prompt are required' });
  }

  // Define grading grid based on exam type
  let gradingGrid = '';
  if (examType === 'DELF B1') {
    gradingGrid = `
      - Respect de la consigne (2 pts)
      - Capacité à présenter des faits (4 pts)
      - Capacité à exprimer sa pensée (4 pts)
      - Cohérence et cohésion (3 pts)
      - Compétence lexicale/orthographe (5 pts)
      - Compétence grammaticale/syntaxe (7 pts)
    `;
  } else {
    gradingGrid = `
      - Compréhension du sujet
      - Structure du texte
      - Richesse du vocabulaire
      - Correction grammaticale
    `;
  }

  try {
    const evaluation = await evaluateText(text, prompt, gradingGrid);
    res.json(evaluation);
  } catch (error) {
    res.status(500).json({ error: 'Failed to evaluate submission' });
  }
};
