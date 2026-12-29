import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { fetchExamById, evaluateSubmission, saveExamResult, updateAssignmentStatus } from '../services/api';
import { Clock, ChevronRight, ChevronLeft, Send, Loader2, BookOpen, Headphones, PenTool, Mic, FileText, Volume2 } from 'lucide-react';
import AudioRecorder from '../components/AudioRecorder';
import RestrictedAudioPlayer from '../components/RestrictedAudioPlayer';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Exam: React.FC = () => {
  const { t } = useTranslation();
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();
  const isTerminating = useRef(false);
  const isRedirecting = useRef(false);
  
  const [exam, setExam] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Initialize answers as empty - never load from localStorage to prevent pre-filled answers
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const hasStartedExam = useRef(false);

  // Clear any cached answers when exam loads
  useEffect(() => {
    localStorage.removeItem(`exam_answers_${examId}`);
  }, [examId]);

  const fireAndForgetTerminate = useCallback((reason: string) => {
    if (!examId) return;
    const token = localStorage.getItem('token');
    if (!token) return;

    const url = `http://localhost:5002/language-exams/api/v1/assignments/${examId}/terminate`;
    try {
      fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ reason }),
        keepalive: true
      });
    } catch {
      // best-effort
    }
  }, [examId]);

  const terminateExam = useCallback(async (reason: string) => {
    if (isTerminating.current || !exam || isRedirecting.current) return;
    isTerminating.current = true;

    console.log(`Terminating exam: ${reason}`);
    
    const token = localStorage.getItem('token');
    const url = `http://localhost:5002/language-exams/api/v1/assignments/${examId}/terminate`;

    // Use fetch with keepalive for more reliability during page close
    try {
      await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ reason }),
        keepalive: true
      });
      
      isRedirecting.current = true;
      localStorage.removeItem(`exam_answers_${examId}`);
      navigate('/results', { replace: true });
    } catch (error) {
      console.error('Failed to terminate exam properly:', error);
      isRedirecting.current = true;
      navigate('/', { replace: true });
    }
  }, [exam, examId, navigate]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // Terminate if they leave at ANY point (including instructions)
      if (!evaluation && !isTerminating.current && !isRedirecting.current && exam && hasStartedExam.current) {
        // Standard way to show browser confirmation
        e.preventDefault();
        e.returnValue = '';
      }
    };

    const handlePageHide = () => {
      // Fires only when the page is actually unloading (refresh/close/navigation)
      if (!evaluation && !isTerminating.current && !isRedirecting.current && exam && hasStartedExam.current) {
        isTerminating.current = true;
        fireAndForgetTerminate('Page refresh or close');
        localStorage.removeItem(`exam_answers_${examId}`);
      }
    };

    const handleVisibilityChange = () => {
      // If user switches tabs or minimizes window during exam, terminate immediately
      if (document.visibilityState === 'hidden' && !evaluation && !isTerminating.current && !isRedirecting.current && exam && hasStartedExam.current) {
        terminateExam("User left the exam page (visibility change)");
      }
    };

    const handlePopState = () => {
      if (!evaluation && !isTerminating.current && !isRedirecting.current && exam && hasStartedExam.current) {
        // Immediately terminate without confirmation - this is the rule
        terminateExam("Navigation arrière - Examen terminé automatiquement");
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('popstate', handlePopState);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Initial push state to enable popstate detection
    window.history.pushState(null, '', window.location.pathname + window.location.search);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [evaluation, terminateExam, fireAndForgetTerminate, exam, examId]);

  useEffect(() => {
    const loadExam = async () => {
      if (!examId) return;
      try {
        const data = await fetchExamById(examId);
        setExam(data);
        hasStartedExam.current = true; // Mark that exam has started
        if (data.sections && data.sections.length > 0) {
          setTimeLeft(data.sections[0].duration * 60);
        }
        
        // Mark as in-progress in the background
        updateAssignmentStatus(Number(examId), 'in-progress').catch(err => {
          console.error('Failed to update assignment status to in-progress:', err);
        });
      } catch (error) {
        console.error('Failed to fetch exam:');
      } finally {
        setLoading(false);
      }
    };
    loadExam();
  }, [examId]);

  useEffect(() => {
    if (timeLeft > 0 && !evaluation) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && exam && !evaluation) {
      handleSubmitSection();
    }
  }, [timeLeft, evaluation, exam]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Loader2 className="w-12 h-12 text-canada-red animate-spin mb-4" />
      <p className="text-slate-500 font-bold animate-pulse">{t('common.loading')}</p>
    </div>
  );

  if (!exam || !exam.sections || exam.sections.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 rounded-3xl mb-6">
          <FileText className="w-10 h-10 text-canada-red" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">{t('exam.notFound', 'Examen non trouvé')}</h2>
        <p className="text-slate-500 mb-8">Cet examen n'existe pas ou n'est plus disponible.</p>
        <button 
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }

  const section = exam.sections[currentSectionIndex];
  const isListeningSection = section.section_type === 'listening';
  const isReadingSection = section.section_type === 'reading';
  const isSinglePageSection = isListeningSection || (exam.exam_type === 'DELF B1' && isReadingSection);
  const currentQuestion = section.questions[currentQuestionIndex];

  const handleAnswerChange = (questionId: number, value: any) => {
    setAnswers(prev => ({ ...prev, [`${section.id}_${questionId}`]: value }));
  };

  const handleAudioRecording = async (blob: Blob) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = () => {
      const base64data = reader.result;
      handleAnswerChange(currentQuestion.id, base64data);
    };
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
    
    if (section.section_type === 'writing') {
      const writingAnswer = answers[`${section.id}_${currentQuestion.id}`] || "";
      try {
        const result = await evaluateSubmission(writingAnswer, currentQuestion.text, exam.exam_type);
        setEvaluation(result);
      } catch (error) {
        console.error('Evaluation failed:', error);
        // Move to next section anyway if evaluation fails
        moveToNextSection();
      }
    } else {
      moveToNextSection();
    }
    setIsSubmitting(false);
  };

  const moveToNextSection = async () => {
    if (currentSectionIndex < exam.sections.length - 1) {
      const nextIndex = currentSectionIndex + 1;
      setCurrentSectionIndex(nextIndex);
      setCurrentQuestionIndex(0);
      setTimeLeft(exam.sections[nextIndex].duration * 60);
    } else {
      try {
        isRedirecting.current = true;
        await saveExamResult({
          examId: exam.id,
          answers,
          score: 0,
          level: 'Pending'
        });

        await updateAssignmentStatus(Number(examId), 'completed');
        
        localStorage.removeItem(`exam_answers_${examId}`);
        navigate('/results');
      } catch (error) {
        console.error('Failed to save results:', error);
        navigate('/results');
      }
    }
  };

  const handleContinueAfterEvaluation = () => {
    setEvaluation(null);
    moveToNextSection();
  };

  // Helper to get audio URL for listening section
  const getSectionAudioUrl = () => {
    // If it's the DELF B1 exam and listening section, use the integral audio
    if (exam.exam_type === 'DELF B1' && isListeningSection) {
      return '/audio/delf-b1-tp-coll-exemple1-integral.mp3';
    }
    // Fallback to the first question's audio if available
    return section.questions.find((q: any) => q.audio_url)?.audio_url;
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
              {isSinglePageSection 
                ? Math.round(((currentSectionIndex + 1) * 100) / exam.sections.length)
                : Math.round(((currentSectionIndex * 100) / exam.sections.length) + ((currentQuestionIndex + 1) * (100 / exam.sections.length) / section.questions.length))}%
            </span>
          </div>
        </div>
        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden shadow-inner">
          <div 
            className="bg-canada-red h-full rounded-full transition-all duration-500 ease-out shadow-lg shadow-red-100"
            style={{ width: `${isSinglePageSection 
              ? ((currentSectionIndex + 1) * 100) / exam.sections.length 
              : ((currentSectionIndex * 100) / exam.sections.length) + ((currentQuestionIndex + 1) * (100 / exam.sections.length) / section.questions.length)}%` }}
          />
        </div>
      </div>

      {evaluation ? (
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-12 animate-in fade-in zoom-in duration-500">
          {/* Result content */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-red-50 text-canada-red mb-6 border border-red-100 shadow-inner">
              <span className="text-4xl font-black tracking-tighter">{evaluation.score}</span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Analyse de l'IA</h3>
            <p className="text-slate-500 mt-2 font-medium">Évaluation basée sur les critères officiels</p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10">
            {evaluation.criteria && Object.entries(evaluation.criteria).map(([key, value]: [string, any]) => (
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
              {currentSectionIndex < exam.sections.length - 1 ? 'Exercice suivant' : 'Voir le bilan final'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-14 h-14 rounded-2xl bg-canada-red flex items-center justify-center text-white shadow-lg shadow-red-200">
                {section.section_type === 'reading' && <BookOpen size={28} />}
                {section.section_type === 'listening' && <Headphones size={28} />}
                {section.section_type === 'writing' && <PenTool size={28} />}
                {section.section_type === 'speaking' && <Mic size={28} />}
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  {section.title} {section.total_points ? `(${section.total_points} points)` : ''}
                </h2>
                <div className="flex items-center space-x-2 mt-1">
                  <MapleLeaf className="w-3 h-3 text-canada-red animate-pulse" />
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                    {isSinglePageSection ? `${section.questions.length} Questions` : `Question ${currentQuestionIndex + 1} / ${section.questions.length}`}
                  </p>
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
            {isListeningSection && (
              <div className="mb-10">
                <RestrictedAudioPlayer src={getSectionAudioUrl() || ''} />
                <div className="mt-4 p-4 bg-blue-50 rounded-2xl border border-blue-100 text-blue-800 text-sm font-medium flex items-start">
                  <div className="mr-3 mt-0.5">
                    <Volume2 size={16} />
                  </div>
                  <p>L'audio a démarré automatiquement. Vous pouvez régler le volume ci-dessus. L'audio ne peut pas être mis en pause ou reculé.</p>
                </div>
              </div>
            )}

            {isSinglePageSection ? (
              <div className="space-y-12">
                {section.questions.map((q: any, idx: number) => (
                  <React.Fragment key={q.id}>
                    {/* Add Exercise Headers for Listening */}
                    {isListeningSection && idx === 0 && (
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl inline-block mb-8 font-black uppercase tracking-widest text-sm">
                        Exercice 1 (7 points)
                      </div>
                    )}
                    {isListeningSection && idx === 6 && (
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl inline-block mb-8 mt-12 font-black uppercase tracking-widest text-sm">
                        Exercice 2 (9 points)
                      </div>
                    )}
                    {isListeningSection && idx === 13 && (
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl inline-block mb-8 mt-12 font-black uppercase tracking-widest text-sm">
                        Exercice 3 (9 points)
                      </div>
                    )}

                    {/* Add Exercise Headers for Reading */}
                    {isReadingSection && idx === 0 && (
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl inline-block mb-8 font-black uppercase tracking-widest text-sm">
                        Exercice 1 (8 points)
                      </div>
                    )}
                    {isReadingSection && idx === 16 && (
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl inline-block mb-8 mt-12 font-black uppercase tracking-widest text-sm">
                        Exercice 2 (8 points)
                      </div>
                    )}
                    {isReadingSection && idx === 23 && (
                      <div className="bg-slate-900 text-white px-6 py-3 rounded-xl inline-block mb-8 mt-12 font-black uppercase tracking-widest text-sm">
                        Exercice 3 (9 points)
                      </div>
                    )}

                    {/* Show Passage if available (for Reading) */}
                    {q.passage && (
                      <div className="mb-10 bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-inner">
                        <div className="flex items-center space-x-2 text-canada-red mb-4">
                          <FileText size={18} />
                          <span className="text-xs font-black uppercase tracking-widest">Document de référence</span>
                        </div>
                        <div className="text-slate-800 leading-relaxed text-lg font-serif whitespace-pre-wrap max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                          {q.passage}
                        </div>
                      </div>
                    )}
                    
                    <div className="pb-12 border-b border-slate-100 last:border-0">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-black">
                            {idx + 1}
                          </span>
                          <h3 className="text-xl font-black text-slate-900 leading-tight">
                            {q.text}
                          </h3>
                        </div>
                        {q.points && (
                          <span className="text-sm font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                            {q.points} {q.points > 1 ? 'points' : 'point'}
                          </span>
                        )}
                      </div>

                      {q.image_url && (
                        <div className="mb-6 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white p-4">
                          <img src={q.image_url} alt="Reference" className="max-h-64 mx-auto" />
                        </div>
                      )}

                      <div className="grid gap-3">
                        {q.options?.map((option: string, oIdx: number) => (
                          <label
                            key={oIdx}
                            className={`group flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                              answers[`${section.id}_${q.id}`] === option
                                ? 'border-canada-red bg-red-50/50'
                                : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id.toString()}
                              value={option}
                              checked={answers[`${section.id}_${q.id}`] === option}
                              onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                              className="hidden"
                            />
                            <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-colors ${
                              answers[`${section.id}_${q.id}`] === option 
                                ? 'border-canada-red bg-canada-red' 
                                : 'border-slate-300'
                            }`}>
                              {answers[`${section.id}_${q.id}`] === option && (
                                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                              )}
                            </div>
                            <span className={`text-base ${
                              answers[`${section.id}_${q.id}`] === option 
                                ? 'text-red-900 font-semibold' 
                                : 'text-slate-700'
                            }`}>
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            ) : (
              <>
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

                <div className="mb-8 flex items-center justify-between">
                  <h3 className="text-2xl font-black text-slate-900 leading-tight">
                    {currentQuestion.text}
                  </h3>
                  {currentQuestion.points && (
                    <span className="text-sm font-black text-slate-400 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 ml-4 whitespace-nowrap">
                      {currentQuestion.points} {currentQuestion.points > 1 ? 'points' : 'point'}
                    </span>
                  )}
                </div>

                {currentQuestion.image_url && (
                  <div className="mb-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-xs font-black uppercase tracking-widest text-slate-400">Illustration de référence</span>
                      <div className="h-px flex-1 bg-slate-100"></div>
                    </div>
                    <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-lg bg-white p-6">
                      <img 
                        src={currentQuestion.image_url} 
                        alt="Question reference" 
                        className="w-full h-auto object-contain max-h-[500px] mx-auto"
                      />
                    </div>
                  </div>
                )}

                {currentQuestion.question_type === 'listening' && currentQuestion.audio_url && (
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
                          src={currentQuestion.audio_url}
                        >
                          Votre navigateur ne supporte pas l'élément audio.
                        </audio>
                      </div>
                    </div>
                  </div>
                )}

                {currentQuestion.question_type === 'multiple-choice' && (
                  <div className="grid gap-4">
                    {currentQuestion.options?.map((option: string, idx: number) => (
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
                          name={currentQuestion.id.toString()}
                          value={option}
                          checked={answers[`${section.id}_${currentQuestion.id}`] === option}
                          onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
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

                {currentQuestion.question_type === 'essay' && (
                  <div className="relative">
                    <textarea
                      className="w-full h-80 p-6 rounded-2xl border-2 border-slate-100 focus:border-canada-red focus:ring-4 focus:ring-red-50 transition-all resize-none text-lg text-slate-800 leading-relaxed outline-none"
                      placeholder="Rédigez votre réponse ici..."
                      value={answers[`${section.id}_${currentQuestion.id}`] || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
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

                {section.section_type === 'speaking' && (
                  <div className="space-y-6">
                    <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 text-blue-800 font-medium">
                      <p>Veuillez enregistrer votre réponse oralement. Vous avez jusqu'à 2 minutes pour vous exprimer.</p>
                    </div>
                    <AudioRecorder onRecordingComplete={handleAudioRecording} maxDuration={120} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-10">
        {!isSinglePageSection && (
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center px-8 py-4 rounded-2xl font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
          >
            <ChevronLeft size={24} className="mr-2" />
            Précédent
          </button>
        )}

        {isSinglePageSection || currentQuestionIndex === section.questions.length - 1 ? (
          <button
            onClick={handleSubmitSection}
            disabled={isSubmitting}
            className={`flex items-center px-10 py-4 bg-canada-red text-white rounded-2xl font-black text-lg hover:bg-red-700 transition-all duration-200 shadow-xl shadow-red-200 disabled:opacity-70 active:scale-95 ${isSinglePageSection ? 'w-full justify-center' : ''}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={24} className="mr-3 animate-spin" />
                Évaluation...
              </>
            ) : (
              <>
                {currentSectionIndex < exam.sections.length - 1 ? "Passer à l'exercice suivant" : 'Terminer l\'examen'}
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
    </div>
  );
};

export default Exam;
