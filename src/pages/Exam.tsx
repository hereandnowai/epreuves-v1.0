import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tefModelExams } from '../data/examData';
import { evaluateWrittenExpression } from '../utils/aiEvaluator';
import type { EvaluationResult } from '../utils/aiEvaluator';
import { Clock, ChevronRight, ChevronLeft, Send, Loader2, BookOpen, Headphones, PenTool, Mic, FileText } from 'lucide-react';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Exam: React.FC = () => {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();
  const exam = tefModelExams.find(e => e.id === examId);

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  const section = exam?.sections[currentSectionIndex];
  const [timeLeft, setTimeLeft] = useState(section ? section.duration * 60 : 0);

  useEffect(() => {
    if (!section) return;
    setTimeLeft(section.duration * 60);
    setCurrentQuestionIndex(0);
  }, [currentSectionIndex, section?.id]);

  useEffect(() => {
    if (!section) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [section?.id]);

  if (!exam || !section) return <div>Examen non trouvé</div>;

  const currentQuestion = section.questions[currentQuestionIndex];

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({ ...prev, [`${section.id}_${currentQuestion.id}`]: value }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < section.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmitSection = async () => {
    setIsSubmitting(true);
    
    if (section.id === 'writing') {
      // Evaluate the first writing task for demo
      const writingAnswer = answers[`${section.id}_${section.questions[0].id}`] || "";
      const result = await evaluateWrittenExpression(writingAnswer, section.questions[0].text);
      setEvaluation(result);
    } else {
      // Move to next section or finish
      if (currentSectionIndex < exam.sections.length - 1) {
        setCurrentSectionIndex(prev => prev + 1);
      } else {
        navigate('/results', { state: { answers, examId: exam.id } });
      }
    }
    setIsSubmitting(false);
  };

  const handleContinueAfterEvaluation = () => {
    setEvaluation(null);
    if (currentSectionIndex < exam.sections.length - 1) {
      setCurrentSectionIndex(prev => prev + 1);
    } else {
      navigate('/results', { state: { answers, examId: exam.id } });
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Progression de l'examen</p>
            <h3 className="text-lg font-black text-slate-900">{exam.title}</h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-canada-red tracking-tighter">
              {Math.round(((currentSectionIndex * 100) / exam.sections.length) + ((currentQuestionIndex + 1) * (100 / exam.sections.length) / section.questions.length))}%
            </span>
          </div>
        </div>
        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden shadow-inner">
          <div 
            className="bg-canada-red h-full rounded-full transition-all duration-500 ease-out shadow-lg shadow-red-100"
            style={{ width: `${((currentSectionIndex * 100) / exam.sections.length) + ((currentQuestionIndex + 1) * (100 / exam.sections.length) / section.questions.length)}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="w-14 h-14 rounded-2xl bg-canada-red flex items-center justify-center text-white shadow-lg shadow-red-200">
              {section.id === 'reading' && <BookOpen size={28} />}
              {section.id === 'listening' && <Headphones size={28} />}
              {section.id === 'writing' && <PenTool size={28} />}
              {section.id === 'speaking' && <Mic size={28} />}
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{section.title}</h2>
              <div className="flex items-center space-x-2 mt-1">
                <MapleLeaf className="w-3 h-3 text-canada-red animate-pulse" />
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Question {currentQuestionIndex + 1} / {section.questions.length}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
            <Clock size={20} className="text-canada-red" />
            <span className="text-xl font-black text-slate-900 tabular-nums">
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="p-12">
          {/* Question Content */}
          {currentQuestion.passage && (
            <div className="mb-10 sticky top-0 z-20 bg-white/95 backdrop-blur-md -mx-12 -mt-12 p-12 border-b border-slate-100 shadow-sm">
              <div className="flex items-center space-x-2 text-canada-red mb-6">
                <FileText size={18} />
                <span className="text-xs font-black uppercase tracking-widest">Document de référence</span>
                <div className="h-px flex-1 bg-red-100"></div>
              </div>
              <div className="text-slate-800 leading-relaxed text-xl font-serif bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-inner max-h-[40vh] overflow-y-auto custom-scrollbar">
                {currentQuestion.passage}
              </div>
            </div>
          )}

          <div className="mb-8">
            <h3 className="text-2xl font-black text-slate-900 leading-tight mb-6">
              {currentQuestion.text}
            </h3>
          </div>

          {currentQuestion.image && (
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">Illustration de référence</span>
                <div className="h-px flex-1 bg-slate-100"></div>
              </div>
              <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-lg bg-white p-6">
                <img 
                  src={currentQuestion.image} 
                  alt="Question reference" 
                  className="w-full h-auto object-contain max-h-[500px] mx-auto"
                />
              </div>
            </div>
          )}

          {currentQuestion.type === 'audio' && (
            <div className="mb-8 p-8 bg-red-50 rounded-[2rem] border border-red-100">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-2xl bg-canada-red flex items-center justify-center text-white shadow-lg">
                  <Headphones size={32} />
                </div>
                <div className="flex-1">
                  <p className="text-red-900 font-bold mb-2">Document sonore</p>
                  <audio 
                    controls 
                    className="w-full h-10"
                    src={currentQuestion.audioUrl}
                  >
                    Votre navigateur ne supporte pas l'élément audio.
                  </audio>
                </div>
              </div>
              
              <div className="mt-8 grid gap-4">
                {currentQuestion.options?.map((option, idx) => (
                  <label
                    key={idx}
                    className={`group flex items-center p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                      answers[`${section.id}_${currentQuestion.id}`] === option
                        ? 'border-canada-red bg-white ring-4 ring-red-50'
                        : 'border-white bg-white/50 hover:border-slate-200 hover:bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      value={option}
                      checked={answers[`${section.id}_${currentQuestion.id}`] === option}
                      onChange={(e) => handleAnswerChange(e.target.value)}
                      className="hidden"
                    />
                    <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${
                      answers[`${section.id}_${currentQuestion.id}`] === option 
                        ? 'border-canada-red bg-canada-red' 
                        : 'border-slate-300 group-hover:border-slate-400'
                    }`}>
                      {answers[`${section.id}_${currentQuestion.id}`] === option && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className={`text-lg ${
                      answers[`${section.id}_${currentQuestion.id}`] === option 
                        ? 'text-red-900 font-semibold' 
                        : 'text-slate-700'
                    }`}>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {currentQuestion.type === 'multiple-choice' && (
            <div className="grid gap-4">
              {currentQuestion.options?.map((option, idx) => (
                <label
                  key={idx}
                  className={`group flex items-center p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                    answers[`${section.id}_${currentQuestion.id}`] === option
                      ? 'border-canada-red bg-red-50/50 ring-4 ring-red-50'
                      : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    value={option}
                    checked={answers[`${section.id}_${currentQuestion.id}`] === option}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    className="hidden"
                  />
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${
                    answers[`${section.id}_${currentQuestion.id}`] === option 
                      ? 'border-canada-red bg-canada-red' 
                      : 'border-slate-300 group-hover:border-slate-400'
                  }`}>
                    {answers[`${section.id}_${currentQuestion.id}`] === option && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span className={`text-lg ${
                    answers[`${section.id}_${currentQuestion.id}`] === option 
                      ? 'text-red-900 font-semibold' 
                      : 'text-slate-700'
                  }`}>
                    {option}
                  </span>
                </label>
              ))}
            </div>
          )}

          {currentQuestion.type === 'text' && (
            <div className="relative">
              <textarea
                className="w-full h-80 p-6 rounded-2xl border-2 border-slate-100 focus:border-canada-red focus:ring-4 focus:ring-red-50 transition-all resize-none text-lg text-slate-800 leading-relaxed outline-none"
                placeholder="Rédigez votre réponse ici..."
                value={answers[`${section.id}_${currentQuestion.id}`] || ''}
                onChange={(e) => handleAnswerChange(e.target.value)}
              />
              <div className="absolute bottom-4 right-6 flex items-center space-x-2 bg-white/80 backdrop-blur px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Nombre de mots :</span>
                <span className={`text-sm font-black ${
                  (answers[`${section.id}_${currentQuestion.id}`] || '').trim().split(/\s+/).filter(Boolean).length < 80 
                    ? 'text-orange-500' 
                    : 'text-green-600'
                }`}>
                  {(answers[`${section.id}_${currentQuestion.id}`] || '').trim().split(/\s+/).filter(Boolean).length}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-10">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="flex items-center px-8 py-4 rounded-2xl font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
        >
          <ChevronLeft size={24} className="mr-2" />
          Précédent
        </button>

        {currentQuestionIndex === section.questions.length - 1 ? (
          <button
            onClick={handleSubmitSection}
            disabled={isSubmitting}
            className="flex items-center px-10 py-4 bg-canada-red text-white rounded-2xl font-black text-lg hover:bg-red-700 transition-all duration-200 shadow-xl shadow-red-200 disabled:opacity-70 active:scale-95"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={24} className="mr-3 animate-spin" />
                Évaluation...
              </>
            ) : (
              <>
                Terminer l'épreuve
                <Send size={20} className="ml-3" />
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="flex items-center px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition-all duration-200 shadow-xl shadow-slate-200 active:scale-95"
          >
            Suivant
            <ChevronRight size={24} className="ml-3" />
          </button>
        )}
      </div>

      {/* AI Evaluation Result Modal */}
      {evaluation && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] max-w-2xl w-full p-10 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-300">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-red-50 text-canada-red mb-6 border border-red-100 shadow-inner">
                <span className="text-4xl font-black tracking-tighter">{evaluation.score}</span>
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">Analyse de l'IA</h3>
              <p className="text-slate-500 mt-2 font-medium">Évaluation basée sur les critères officiels du TEF</p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {Object.entries(evaluation.criteria).map(([key, value]) => (
                <div key={key} className="bg-slate-50 p-6 rounded-[1.5rem] border border-slate-100">
                  <div className="flex justify-between mb-3">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{key}</span>
                    <span className="text-sm font-black text-slate-900">{value}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-canada-red h-full rounded-full transition-all duration-1000"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-red-50 p-8 rounded-[2rem] mb-10 border border-red-100 relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-black text-red-900 mb-3 flex items-center">
                  <MapleLeaf className="w-4 h-4 mr-2" />
                  Commentaires détaillés
                </h4>
                <p className="text-red-800 leading-relaxed font-medium italic">"{evaluation.feedback}"</p>
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-canada-red/5 rounded-full blur-2xl"></div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleContinueAfterEvaluation}
                className="flex-1 py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-lg hover:bg-slate-800 transition-all duration-200 shadow-xl shadow-slate-200 active:scale-95"
              >
                {currentSectionIndex < exam.sections.length - 1 ? 'Section suivante' : 'Voir le bilan final'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exam;
