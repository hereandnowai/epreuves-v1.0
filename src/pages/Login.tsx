import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { login } from '../services/auth';
import { Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Login: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);
      if (data?.token) {
        navigate('/');
      } else {
        setError(t('login.errorInvalid', 'Email ou mot de passe incorrect.'));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      if (message.toLowerCase().includes('invalid credentials')) {
        setError(t('login.errorInvalid'));
      } else if (message) {
        setError(message);
      } else {
        setError(t('login.errorGeneric'));
      }
    } finally {
      setLoading(false);
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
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
        {/* Language Switcher */}
        <div className="flex justify-center mb-8 space-x-4">
          <button 
            onClick={() => changeLanguage('fr')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all ${i18n.language === 'fr' ? 'bg-white shadow-md ring-1 ring-slate-200' : 'text-slate-400 hover:bg-white/50'}`}
          >
            <span className="text-xl">🇫🇷</span>
            <span className="text-xs font-black uppercase tracking-widest">FR</span>
          </button>
          <button 
            onClick={() => changeLanguage('en')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all ${i18n.language === 'en' ? 'bg-white shadow-md ring-1 ring-slate-200' : 'text-slate-400 hover:bg-white/50'}`}
          >
            <span className="text-xl">🇬🇧</span>
            <span className="text-xs font-black uppercase tracking-widest">EN</span>
          </button>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-10 md:p-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 rounded-3xl mb-6 shadow-inner">
              <MapleLeaf className="w-10 h-10 text-canada-red" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              {t('login.title')}
            </h1>
            <p className="text-slate-500 font-medium">
              {t('login.subtitle')}
            </p>
          </div>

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
                  placeholder="admin@hereandnowai.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                {t('login.password', 'Mot de passe')}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-canada-red transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-canada-red/20 focus:border-canada-red focus:bg-white transition-all"
                  placeholder="••••••••"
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
                  {t('login.button')}
                  <div className="ml-2 group-hover:translate-x-1 transition-transform">→</div>
                </>
              )}
            </button>

            <div className="flex flex-col space-y-4 pt-4">
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={() => navigate('/forgot-password')}
                  className="text-slate-500 hover:text-canada-red font-bold transition-colors"
                >
                  {t('login.forgotPassword', 'Mot de passe oublié ?')}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="text-canada-red hover:text-slate-900 font-black transition-colors"
                >
                  {t('login.createAccount', 'Créer un compte')}
                </button>
              </div>
            </div>
          </form>

          <div className="mt-10 pt-10 border-t border-slate-50 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Powered by</p>
            <img 
              src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/logo-of-here-and-now-ai.png" 
              alt="HERE AND NOW AI" 
              className="h-8 mx-auto opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

