import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Trophy, ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import { fetchMyResults } from '../services/api';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

interface ExamResult {
  id: number;
  exam_id: number;
  exam_title: string;
  exam_type: string;
  score: number;
  level: string;
  status: 'pending' | 'approved' | 'rejected';
  ai_feedback: string;
  admin_feedback: string;
  created_at: string;
}

const Results: React.FC = () => {
  const { t } = useTranslation();
  const [results, setResults] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const loadResults = async () => {
      try {
        const data = await fetchMyResults();
        setResults(data);
      } catch (error) {
        console.error('Failed to fetch results:', error);
      } finally {
        setLoading(false);
      }
    };
    loadResults();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Loader2 className="w-12 h-12 text-canada-red animate-spin mb-4" />
      <p className="text-slate-500 font-bold animate-pulse">{t('common.loading')}</p>
    </div>
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-amber-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Approuvé';
      case 'rejected':
        return 'Rejeté';
      default:
        return 'En attente d\'approbation';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <div className="mb-12">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-red-50 text-canada-red rounded-full text-xs font-black uppercase tracking-widest mb-4 border border-red-100">
          <MapleLeaf className="w-3 h-3" />
          <span>Mes résultats</span>
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
          Bienvenue, {user?.name || 'Candidat'} !
        </h2>
        <p className="text-lg text-slate-500">
          Consultez vos résultats d'examens ci-dessous.
        </p>
      </div>

      {results.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-16 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-50 rounded-full mb-6">
            <Trophy className="w-12 h-12 text-slate-300" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">Aucun résultat disponible</h3>
          <p className="text-slate-500 max-w-md mx-auto mb-8">
            Vous n'avez pas encore passé d'examen ou vos résultats sont en cours de traitement.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center px-8 py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all"
          >
            Voir mes examens
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {results.map((result) => (
            <div 
              key={result.id} 
              className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-black text-slate-900">{result.exam_title}</h3>
                      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(result.status)}`}>
                        {getStatusIcon(result.status)}
                        <span className="ml-1">{getStatusText(result.status)}</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">
                      Soumis le {new Date(result.created_at).toLocaleDateString('fr-FR', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>

                  {result.status === 'approved' ? (
                    <div className="flex items-center space-x-8">
                      <div className="text-center">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Score</p>
                        <p className="text-3xl font-black text-slate-900">
                          {result.score} <span className="text-lg text-slate-400">/ 100</span>
                        </p>
                      </div>
                      <div className="text-center px-6 py-3 bg-canada-red rounded-2xl">
                        <p className="text-xs font-black text-red-200 uppercase tracking-widest mb-1">Niveau</p>
                        <p className="text-2xl font-black text-white">{result.level || 'N/A'}</p>
                      </div>
                    </div>
                  ) : result.status === 'pending' ? (
                    <div className="flex items-center space-x-3 px-6 py-4 bg-amber-50 rounded-2xl border border-amber-200">
                      <AlertCircle className="w-6 h-6 text-amber-500" />
                      <div>
                        <p className="font-bold text-amber-800">En attente de validation</p>
                        <p className="text-sm text-amber-600">Un administrateur vérifiera bientôt votre examen.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 px-6 py-4 bg-red-50 rounded-2xl border border-red-200">
                      <XCircle className="w-6 h-6 text-red-500" />
                      <div>
                        <p className="font-bold text-red-800">Examen rejeté</p>
                        <p className="text-sm text-red-600">Contactez votre administrateur pour plus d'informations.</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Show feedback only for approved results */}
                {result.status === 'approved' && (result.ai_feedback || result.admin_feedback) && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    {result.ai_feedback && (
                      <div className="bg-slate-50 p-6 rounded-2xl mb-4">
                        <h4 className="font-black text-slate-900 mb-2 flex items-center">
                          <MapleLeaf className="w-4 h-4 mr-2 text-canada-red" />
                          Évaluation IA
                        </h4>
                        <p className="text-slate-600 leading-relaxed">{result.ai_feedback}</p>
                      </div>
                    )}
                    {result.admin_feedback && (
                      <div className="bg-blue-50 p-6 rounded-2xl">
                        <h4 className="font-black text-blue-900 mb-2">Commentaire de l'administrateur</h4>
                        <p className="text-blue-700 leading-relaxed">{result.admin_feedback}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/" className="inline-flex items-center mt-12 text-slate-400 font-black uppercase tracking-widest text-xs hover:text-slate-900 transition-colors group">
        <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center mr-3 group-hover:border-slate-900 transition-colors">
          <ArrowLeft size={16} />
        </div>
        Retour au tableau de bord
      </Link>
    </div>
  );
};

export default Results;
