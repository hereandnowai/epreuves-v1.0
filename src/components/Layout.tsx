import React from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Settings, LogOut, User, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getCurrentUser, logout } from '../services/auth';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Layout: React.FC = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const isExamPage = location.pathname.startsWith('/exam/');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: t('sidebar.dashboard') },
  ];

  if (user?.role === 'admin') {
    navItems.push({ path: '/admin', icon: Settings, label: t('sidebar.adminPanel') });
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      {!isExamPage && (
        <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
          <div className="p-8">
            <Link to="/" className="block">
              <img 
                src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20Logo%20%26%20name%20V3.0%20-%202021%20-%20version%20RR.png" 
                alt="HERE AND NOW - The Language Institute" 
                className="h-16 object-contain"
              />
            </Link>
            <div className="mt-4 flex items-center space-x-2 px-1">
              <MapleLeaf className="w-4 h-4 text-canada-red" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">TEF Canada Portal</span>
            </div>
          </div>
          
          <nav className="flex-1 px-4 space-y-1">
            <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{t('sidebar.dashboard')}</div>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                  location.pathname === item.path
                    ? 'bg-canada-red text-white shadow-lg shadow-red-100'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon size={22} className={location.pathname === item.path ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'} />
                <span className="font-bold">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center justify-around mb-4 px-4">
              <button 
                onClick={() => changeLanguage('fr')}
                className={`p-2 rounded-xl transition-all ${i18n.language === 'fr' ? 'bg-red-50 ring-2 ring-canada-red' : 'hover:bg-slate-50'}`}
                title="Français"
              >
                <span className="text-2xl">🇫🇷</span>
              </button>
              <button 
                onClick={() => changeLanguage('en')}
                className={`p-2 rounded-xl transition-all ${i18n.language === 'en' ? 'bg-blue-50 ring-2 ring-blue-600' : 'hover:bg-slate-50'}`}
                title="English"
              >
                <span className="text-2xl">🇬🇧</span>
              </button>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl text-slate-500 hover:bg-red-50 hover:text-canada-red transition-all duration-200 group"
            >
              <LogOut size={22} className="text-slate-400 group-hover:text-canada-red" />
              <span className="font-bold">{t('common.logout')}</span>
            </button>
          </div>

          <div className="p-6 border-t border-slate-100">
            <div className="flex flex-col items-center text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Powered by</p>
              <img 
                src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/logo-of-here-and-now-ai.png" 
                alt="HERE AND NOW AI" 
                className="h-8 object-contain mb-2 opacity-80 hover:opacity-100 transition-opacity"
              />
              <p className="text-[9px] font-bold text-slate-400">© 2025 HERE AND NOW AI</p>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${!isExamPage ? 'p-8' : 'p-0'}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
