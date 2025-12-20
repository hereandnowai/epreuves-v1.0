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

export const evaluateWrittenExpression = async (text: string, _prompt: string): Promise<EvaluationResult> => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock evaluation logic based on word count and some keywords
  const wordCount = text.split(/\s+/).length;
  
  let score = 0;
  let feedback = "";
  
  if (wordCount < 50) {
    score = 20;
    feedback = "Votre texte est trop court. Essayez de développer davantage vos idées.";
  } else if (wordCount < 150) {
    score = 60;
    feedback = "Bonne tentative, mais vous pourriez enrichir votre vocabulaire et structurer mieux vos paragraphes.";
  } else {
    score = 85;
    feedback = "Excellent travail ! Votre texte est cohérent, bien structuré et utilise un vocabulaire varié.";
  }

  return {
    score,
    feedback,
    criteria: {
      vocabulary: Math.min(100, score + 5),
      grammar: Math.min(100, score - 5),
      coherence: score,
      relevance: Math.min(100, score + 10),
    }
  };
};
