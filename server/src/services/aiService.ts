import axios from 'axios';

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate';
const MODEL_NAME = process.env.OLLAMA_MODEL || 'mistral'; // Default to mistral if not specified

export interface EvaluationResult {
  score: number;
  feedback: string;
  criteria: {
    vocabulary: number;
    grammar: number;
    coherence: number;
    relevance: number;
  };
}

export const evaluateText = async (text: string, prompt: string, gradingGrid: string): Promise<EvaluationResult> => {
  const systemPrompt = `
    You are an expert French language examiner. 
    Evaluate the following student essay based on the DELF B1 grading grid.
    
    Grading Grid:
    ${gradingGrid}
    
    Student Prompt:
    ${prompt}
    
    Student Essay:
    ${text}
    
    Provide your evaluation in JSON format with the following structure:
    {
      "score": number (0-100),
      "feedback": "string (in French)",
      "criteria": {
        "vocabulary": number (0-100),
        "grammar": number (0-100),
        "coherence": number (0-100),
        "relevance": number (0-100)
      }
    }
  `;

  try {
    const response = await axios.post(OLLAMA_URL, {
      model: MODEL_NAME,
      prompt: systemPrompt,
      stream: false,
      format: 'json'
    });

    const result = JSON.parse(response.data.response);
    return result;
  } catch (error) {
    console.error('Error calling Ollama:', error);
    // Fallback to mock if Ollama is not available
    return {
      score: 0,
      feedback: "L'évaluation automatique n'est pas disponible pour le moment.",
      criteria: {
        vocabulary: 0,
        grammar: 0,
        coherence: 0,
        relevance: 0
      }
    };
  }
};
