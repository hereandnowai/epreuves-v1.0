import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle, Clock, User, BookOpen, MessageSquare, Plus, Trash2, Loader2, History } from 'lucide-react';
import { fetchPendingResults, fetchAllResults, approveResult, fetchUsers, fetchExams, fetchAssignments, createAssignment, deleteAssignment } from '../services/api';

const Admin: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'results' | 'assignments' | 'history'>('results');
  const [results, setResults] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Assignment form state
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [selectedExam, setSelectedExam] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [pendingResults, allResults, allUsers, allExams, allAssignments] = await Promise.all([
        fetchPendingResults(),
        fetchAllResults(),
        fetchUsers(),
        fetchExams(),
        fetchAssignments()
      ]);
      setResults(pendingResults);
      setHistory(allResults);
      setUsers(allUsers);
      setExams(allExams);
      setAssignments(allAssignments);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number, status: string) => {
    try {
      const feedback = status === 'approved' ? 'Approuvé par l\'administrateur.' : 'Rejeté par l\'administrateur.';
      await approveResult(id, status, feedback);
      setResults(prev => prev.filter(r => r.id !== id));
      // Refresh history
      const allResults = await fetchAllResults();
      setHistory(allResults);
    } catch (error) {
      console.error('Error approving result:', error);
    }
  };

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !selectedExam) return;

    setSubmitting(true);
    try {
      await createAssignment(parseInt(selectedUser), parseInt(selectedExam));
      const updatedAssignments = await fetchAssignments();
      setAssignments(updatedAssignments);
      setSelectedUser('');
      setSelectedExam('');
    } catch (error) {
      console.error('Error creating assignment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAssignment = async (id: number) => {
    try {
      await deleteAssignment(id);
      setAssignments(prev => prev.filter(a => a.id !== id));
    } catch (error) {
      console.error('Error deleting assignment:', error);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="animate-spin text-canada-red" size={48} />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">{t('admin.title')}</h1>
        <p className="text-slate-500 font-medium text-lg">{t('admin.subtitle', 'Gérez les examens, les utilisateurs et approuvez les résultats.')}</p>
      </div>

      <div className="flex space-x-2 bg-slate-100 p-1.5 rounded-2xl w-fit mb-12">
        <button
          onClick={() => setActiveTab('results')}
          className={`flex items-center px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${
            activeTab === 'results' 
              ? 'bg-white text-canada-red shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Clock className="w-4 h-4 mr-2" />
          {t('admin.pendingResults')}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${
            activeTab === 'history' 
              ? 'bg-white text-canada-red shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <History className="w-4 h-4 mr-2" />
          {t('admin.history')}
        </button>
        <button
          onClick={() => setActiveTab('assignments')}
          className={`flex items-center px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${
            activeTab === 'assignments' 
              ? 'bg-white text-canada-red shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('admin.examAssignments')}
        </button>
      </div>

      {activeTab === 'results' ? (
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-xl font-black text-slate-900 flex items-center">
              <Clock className="mr-3 text-canada-red" size={24} />
              {t('admin.pendingResultsTitle', 'Résultats en attente d\'approbation')}
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.participant', 'Participant')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.exam', 'Examen')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.score', 'Score')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.level', 'Niveau')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.submission', 'Soumission')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.actions', 'Actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {results.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center">
                      <div className="flex flex-col items-center">
                        <Clock className="w-12 h-12 text-slate-200 mb-4" />
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
                          {t('admin.noPendingResults', 'Aucun résultat en attente')}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  results.map((result) => (
                    <tr key={result.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-6">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-white group-hover:shadow-md transition-all">
                            <User className="w-5 h-5 text-slate-400" />
                          </div>
                          <div>
                            <span className="block font-black text-slate-900">{result.user_name}</span>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{result.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="font-bold text-slate-600">{result.exam_title}</span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center">
                          <div className="w-2 h-2 rounded-full bg-canada-red mr-2"></div>
                          <span className="font-black text-slate-900">{result.score} / 100</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-black uppercase tracking-widest">
                          {result.level || 'B1'}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-600">
                            {result.submission_time ? new Date(result.submission_time).toLocaleDateString() : 'N/A'}
                          </span>
                          <span className="text-xs font-black text-canada-red uppercase tracking-tighter">
                            {result.submission_time ? new Date(result.submission_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                          </span>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleApprove(result.id, 'approved')}
                            className="p-3 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-100/50"
                            title="Approve"
                          >
                            <CheckCircle className="w-6 h-6" />
                          </button>
                          <button
                            onClick={() => handleApprove(result.id, 'rejected')}
                            className="p-3 text-canada-red hover:bg-red-50 rounded-xl transition-all hover:shadow-lg hover:shadow-red-100/50"
                            title="Reject"
                          >
                            <XCircle className="w-6 h-6" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'history' ? (
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-xl font-black text-slate-900 flex items-center">
              <History className="mr-3 text-canada-red" size={24} />
              {t('admin.historyTitle', 'Historique des examens')}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.participant', 'Participant')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.exam', 'Examen')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.score', 'Score')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.submission', 'Soumission')}</th>
                  <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.status', 'Statut')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-12 text-center">
                      <div className="flex flex-col items-center">
                        <History className="w-12 h-12 text-slate-200 mb-4" />
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
                          {t('admin.noHistory', 'Aucun historique trouvé')}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  history.map((result) => (
                    <tr key={result.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-6">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-white group-hover:shadow-md transition-all">
                            <User className="w-5 h-5 text-slate-400" />
                          </div>
                          <div>
                            <span className="block font-black text-slate-900">{result.user_name}</span>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{result.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="font-bold text-slate-600">{result.exam_title}</span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center">
                          <div className="w-2 h-2 rounded-full bg-canada-red mr-2"></div>
                          <span className="font-black text-slate-900">{result.score} / 100</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-600">
                            {result.submission_time ? new Date(result.submission_time).toLocaleDateString() : 'N/A'}
                          </span>
                          <span className="text-xs font-black text-canada-red uppercase tracking-tighter">
                            {result.submission_time ? new Date(result.submission_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                          </span>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest ${
                          result.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 
                          result.status === 'rejected' ? 'bg-red-100 text-canada-red' : 
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {result.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Assignment Form */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
            <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center">
              <Plus className="mr-3 text-canada-red" size={24} />
              {t('admin.assignNewExam', 'Attribuer un nouvel examen')}
            </h2>
            <form onSubmit={handleAssign} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">{t('admin.participant', 'Participant')}</label>
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-red-50 focus:border-canada-red transition-all outline-none font-medium"
                  required
                >
                  <option value="">{t('admin.selectParticipant', 'Sélectionner un participant')}</option>
                  {users.filter(u => u.role === 'participant').map(user => (
                    <option key={user.id} value={user.id}>{user.full_name} ({user.email})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">{t('admin.exam', 'Examen')}</label>
                <select
                  value={selectedExam}
                  onChange={(e) => setSelectedExam(e.target.value)}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-red-50 focus:border-canada-red transition-all outline-none font-medium"
                  required
                >
                  <option value="">{t('admin.selectExam', 'Sélectionner un examen')}</option>
                  {exams.map(exam => (
                    <option key={exam.id} value={exam.id}>{exam.title}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all shadow-lg disabled:opacity-70 flex items-center justify-center"
              >
                {submitting ? <Loader2 className="animate-spin mr-2" size={20} /> : t('admin.assign', 'Attribuer')}
              </button>
            </form>
          </div>

          {/* Assignments List */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-xl font-black text-slate-900">{t('admin.assignedExams', 'Examens attribués')}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.participant', 'Participant')}</th>
                    <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.exam', 'Examen')}</th>
                    <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.status', 'Statut')}</th>
                    <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.assignedDate', 'Date d\'attribution')}</th>
                    <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">{t('admin.actions', 'Actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {assignments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-slate-400 font-medium">
                        {t('admin.noAssignments', 'Aucune attribution pour le moment.')}
                      </td>
                    </tr>
                  ) : (
                    assignments.map((assignment) => (
                      <tr key={assignment.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-6 font-bold text-slate-900">{assignment.user_name}</td>
                        <td className="p-6 font-medium text-slate-700">{assignment.exam_title}</td>
                        <td className="p-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-black border ${
                            assignment.status === 'completed' 
                              ? 'bg-green-50 text-green-600 border-green-100' 
                              : 'bg-blue-50 text-blue-600 border-blue-100'
                          }`}>
                            {assignment.status === 'completed' ? t('admin.completed', 'Terminé') : t('admin.assigned', 'Attribué')}
                          </span>
                        </td>
                        <td className="p-6 text-slate-500 text-sm font-medium">
                          {new Date(assignment.assigned_at).toLocaleDateString()}
                        </td>
                        <td className="p-6">
                          <button 
                            onClick={() => handleDeleteAssignment(assignment.id)}
                            className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"
                            title={t('admin.deleteAssignment', 'Supprimer l\'attribution')}
                          >
                            <Trash2 size={20} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
