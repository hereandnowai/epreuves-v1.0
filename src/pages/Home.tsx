import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpen, Headphones, PenTool, Mic, ArrowRight, CheckCircle, Clock, Trophy, FileText } from 'lucide-react';
import { fetchExams } from '../services/api';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Home: React.FC = () => {
  const { t } = useTranslation();
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadExams = async () => {
      try {
        const data = await fetchExams();
        setExams(data);
      } catch (error) {
        console.error('Error fetching exams:', error);
      } finally {
        setLoading(false);
      }
    };
    loadExams();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center min-h-[400px]">{t('home.loading', 'Chargement des examens...')}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12 relative">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-red-50 text-canada-red rounded-full text-xs font-black uppercase tracking-widest mb-4 border border-red-100">
          <MapleLeaf className="w-3 h-3" />
          <span>{t('home.session', 'Session d\'entraînement active')}</span>
        </div>
        <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-4">
          {t('home.title')}
        </h2>
        <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
          {t('home.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {exams.length === 0 ? (
          <div className="col-span-full bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-50 rounded-full mb-6">
              <Trophy className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Aucun examen assigné</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Vous n'avez pas d'examen en attente pour le moment. Contactez votre administrateur pour obtenir une nouvelle assignation.
            </p>
          </div>
        ) : (
          exams.map((exam) => (
            <div key={exam.assignment_id || exam.id} className="group bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 hover:shadow-2xl hover:shadow-red-100 transition-all duration-300 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="bg-canada-red w-16 h-16 rounded-2xl text-white flex items-center justify-center shadow-lg shadow-red-200">
                    <FileText size={32} />
                  </div>
                  <span className="text-xs font-black px-3 py-1.5 bg-slate-100 text-slate-500 rounded-xl uppercase tracking-widest">
                    {exam.assignment_id ? `Assigné le ${new Date(exam.assigned_at).toLocaleDateString()}` : t('home.available', 'Disponible')}
                  </span>
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-2">{exam.title}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center text-sm font-bold text-slate-400">
                    <BookOpen size={16} className="mr-2 text-canada-red" />
                    {t('home.reading', 'Compréhension écrite')}
                  </div>
                  <div className="flex items-center text-sm font-bold text-slate-400">
                    <Headphones size={16} className="mr-2 text-canada-red" />
                    {t('home.listening', 'Compréhension orale')}
                  </div>
                  <div className="flex items-center text-sm font-bold text-slate-400">
                    <PenTool size={16} className="mr-2 text-canada-red" />
                    {t('home.writing', 'Expression écrite')}
                  </div>
                  <div className="flex items-center text-sm font-bold text-slate-400">
                    <Mic size={16} className="mr-2 text-canada-red" />
                    {t('home.speaking', 'Expression orale')}
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-sm font-bold text-slate-400 mb-8">
                  <div className="flex items-center">
                    <Clock size={16} className="mr-1.5" />
                    2h 55min total
                  </div>
                </div>

                <Link
                  to={`/exam/${exam.id}${exam.assignment_id ? `?assignmentId=${exam.assignment_id}` : ''}`}
                  className="flex items-center justify-center w-full py-4 px-6 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-canada-red transition-all duration-300 group-hover:translate-y-[-2px]"
                >
                  {t('home.startExam', 'Lancer l\'examen complet')}
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-canada-red opacity-[0.03] rounded-full blur-3xl group-hover:opacity-[0.08] transition-opacity"></div>
            </div>
          ))
        )}
      </div>

      <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-200">
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <MapleLeaf className="w-3 h-3 text-canada-red animate-pulse" />
              <span>{t('home.aiBadge', 'Nouveau : Évaluation IA v4.0')}</span>
            </div>
            <h3 className="text-4xl font-black mb-6 leading-tight">{t('home.aiTitle', 'Correction automatique par Intelligence Artificielle')}</h3>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              {t('home.aiDescription', 'Nos algorithmes analysent votre grammaire, votre vocabulaire et la structure de vos arguments selon la grille officielle de la CCI Paris Île-de-France.')}
            </p>
            <div className="flex flex-wrap gap-4">
              {['Grammaire', 'Vocabulaire', 'Cohérence', 'Pertinence'].map((tag) => (
                <div key={tag} className="flex items-center space-x-2 bg-white/5 backdrop-blur px-4 py-2 rounded-xl border border-white/10">
                  <CheckCircle size={18} className="text-canada-red" />
                  <span className="font-bold">{tag}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="shrink-0 bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl">
             <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-canada-red flex items-center justify-center text-white">
                  <Trophy size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-200 uppercase tracking-widest">Score Estimé</p>
                  <p className="text-2xl font-black">Niveau C1 (Avancé)</p>
                </div>
             </div>
             <div className="space-y-4">
                {[85, 92, 78].map((val, i) => (
                  <div key={i} className="w-48 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="bg-white h-full rounded-full" style={{ width: `${val}%` }}></div>
                  </div>
                ))}
             </div>
          </div>
        </div>
        
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
};

export default Home;
