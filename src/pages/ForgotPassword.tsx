import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, ArrowLeft, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { forgotPassword } from '../services/auth';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const ForgotPassword: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('forgotPassword.errorGeneric', 'Une erreur est survenue.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-50"></div>
        <MapleLeaf className="absolute top-1/4 right-10 w-64 h-64 text-canada-red opacity-[0.02] -rotate-12" />
        <MapleLeaf className="absolute bottom-1/4 left-10 w-48 h-48 text-canada-red opacity-[0.01] rotate-45" />
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-10 md:p-12">
          <button
            onClick={() => navigate('/login')}
            className="flex items-center text-slate-400 hover:text-slate-900 font-bold mb-8 transition-colors group"
          >
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            {t('common.back', 'Retour')}
          </button>

          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 rounded-3xl mb-6 shadow-inner">
              <Mail className="w-10 h-10 text-canada-red" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              {t('forgotPassword.title', 'Mot de passe oublié')}
            </h1>
            <p className="text-slate-500 font-medium">
              {t('forgotPassword.subtitle', 'Entrez votre email pour réinitialiser votre mot de passe.')}
            </p>
          </div>

          {success ? (
            <div className="text-center">
              <div className="mb-8 p-6 bg-green-50 border border-green-100 rounded-3xl flex flex-col items-center text-green-700">
                <CheckCircle2 size={48} className="mb-4" />
                <p className="font-bold">
                  {t('forgotPassword.success', 'Si un compte existe pour cet email, vous recevrez un lien de réinitialisation.')}
                </p>
              </div>
              <button
                onClick={() => navigate('/login')}
                className="w-full py-4 px-6 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-canada-red transition-all duration-300 shadow-lg shadow-slate-200"
              >
                {t('login.button', 'Se connecter')}
              </button>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center text-canada-red text-sm font-bold">
                  <AlertCircle size={18} className="mr-3 shrink-0" />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                    {t('login.email', 'Email')}
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-canada-red transition-colors">
                      <Mail size={20} />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-canada-red/20 focus:border-canada-red focus:bg-white transition-all"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center py-4 px-6 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-canada-red transition-all duration-300 shadow-lg shadow-slate-200 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={24} />
                  ) : (
                    <>
                      {t('forgotPassword.button', 'Réinitialiser')}
                      <div className="ml-2 group-hover:translate-x-1 transition-transform">→</div>
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
