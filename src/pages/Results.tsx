import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, ArrowLeft, Download, Share2, ArrowRight } from 'lucide-react';
import { tefModelExams } from '../data/examData';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Results: React.FC = () => {
  const location = useLocation();
  const { answers, examId } = location.state || { answers: {}, examId: '' };
  const exam = tefModelExams.find(e => e.id === examId) || tefModelExams[0];

  const results = exam.sections.map(section => {
    if (section.id === 'writing' || section.id === 'speaking') {
      return {
        section: section.title,
        score: 380,
        max: 450,
        level: 'B2+'
      };
    }

    const correctCount = section.questions.reduce((acc, q) => {
      const userAnswer = answers[`${section.id}_${q.id}`];
      return userAnswer === q.correctAnswer ? acc + 1 : acc;
    }, 0);

    const maxScore = section.id === 'reading' ? 300 : 360;
    const score = Math.round((correctCount / section.questions.length) * maxScore);
    
    let level = 'A1';
    const percentage = (correctCount / section.questions.length) * 100;
    if (percentage >= 85) level = 'C2';
    else if (percentage >= 75) level = 'C1';
    else if (percentage >= 60) level = 'B2';
    else if (percentage >= 45) level = 'B1';
    else if (percentage >= 30) level = 'A2';

    return {
      section: section.title,
      score,
      max: maxScore,
      level
    };
  });

  const totalScore = results.reduce((acc, curr) => acc + curr.score, 0);
  const maxTotal = results.reduce((acc, curr) => acc + curr.max, 0);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-12">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-16 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/20 mb-8 shadow-2xl">
              <Trophy size={56} className="text-canada-red" />
            </div>
            <h2 className="text-5xl font-black mb-4 tracking-tight">Félicitations, Jean !</h2>
            <p className="text-slate-300 text-xl font-medium max-w-lg mx-auto leading-relaxed">
              Vous avez complété l'examen blanc avec succès. Voici votre analyse de performance.
            </p>
          </div>
          
          {/* Background decorations */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-10 left-10 w-32 h-32 bg-canada-red rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-slate-500 rounded-full blur-3xl"></div>
          </div>
          
          {/* Maple Leaf Watermark */}
          <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
            <MapleLeaf className="w-64 h-64 text-white" />
          </div>
        </div>

        <div className="p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="text-center p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-inner">
              <p className="text-slate-400 font-black uppercase tracking-widest text-xs mb-4">Score Global</p>
              <div className="flex items-baseline justify-center space-x-2">
                <span className="text-7xl font-black text-slate-900 tracking-tighter">{totalScore}</span>
                <span className="text-2xl font-bold text-slate-400">/ {maxTotal}</span>
              </div>
            </div>
            <div className="text-center p-10 bg-red-50 rounded-[2.5rem] border border-red-100 shadow-inner">
              <p className="text-canada-red font-black uppercase tracking-widest text-xs mb-4">Niveau Estimé</p>
              <div className="flex items-center justify-center space-x-4">
                <span className="text-7xl font-black text-canada-red tracking-tighter">B2+</span>
                <div className="text-left">
                  <p className="text-sm font-black text-slate-900 uppercase">Avancé</p>
                  <p className="text-xs font-bold text-canada-red">Équivalent CLB 8</p>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">Analyse détaillée par compétence</h3>
          <div className="grid gap-6">
            {results.map((res, idx) => (
              <div key={idx} className="group flex flex-col md:flex-row md:items-center justify-between p-8 bg-white border border-slate-100 rounded-[2rem] hover:border-red-200 hover:shadow-xl hover:shadow-red-50 transition-all duration-300">
                <div className="mb-6 md:mb-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-xl font-black text-slate-900">{res.section}</h4>
                    <span className="px-3 py-1 bg-red-100 text-canada-red rounded-full text-xs font-black uppercase tracking-widest">
                      {res.level}
                    </span>
                  </div>
                  <p className="text-slate-500 font-medium">Performance stable par rapport à la session précédente</p>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <p className="text-3xl font-black text-slate-900 tracking-tighter">{res.score} <span className="text-lg text-slate-300">/ {res.max}</span></p>
                    <div className="w-48 bg-slate-100 h-3 rounded-full mt-3 overflow-hidden">
                      <div 
                        className="bg-canada-red h-full rounded-full transition-all duration-1000 group-hover:bg-red-500" 
                        style={{ width: `${(res.score / res.max) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-slate-50 items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-canada-red transition-colors">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row gap-6">
          <button className="flex-1 flex items-center justify-center py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-lg hover:bg-slate-800 transition-all duration-300 shadow-xl shadow-slate-200 active:scale-95">
            <Download size={24} className="mr-3" />
            Télécharger le rapport PDF
          </button>
          <button className="flex-1 flex items-center justify-center py-5 bg-white border-2 border-slate-200 text-slate-700 rounded-[1.5rem] font-black text-lg hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 active:scale-95">
            <Share2 size={24} className="mr-3" />
            Partager mes résultats
          </button>
        </div>
      </div>

      <Link to="/" className="inline-flex items-center text-slate-400 font-black uppercase tracking-widest text-xs hover:text-slate-900 transition-colors group">
        <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center mr-3 group-hover:border-slate-900 transition-colors">
          <ArrowLeft size={16} />
        </div>
        Retour au tableau de bord
      </Link>
    </div>
  );
};

export default Results;
