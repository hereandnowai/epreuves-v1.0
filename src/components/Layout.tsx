import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard } from 'lucide-react';

const MapleLeaf = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12,2L10.5,6.5L6,5L7.5,9.5L3,11L7.5,12.5L6,17L10.5,15.5L12,20L13.5,15.5L18,17L16.5,12.5L21,11L16.5,9.5L18,5L13.5,6.5L12,2Z" />
  </svg>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Tableau de bord' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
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
          <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Menu Principal</div>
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

        <div className="p-6 mt-auto border-t border-slate-100">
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="lg:hidden flex items-center space-x-3">
             <img 
              src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20V3.0%20-%20logo%20alone.png" 
              alt="Logo" 
              className="h-8"
            />
             <h1 className="text-xl font-black text-slate-900 tracking-tighter">TEF AI</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-3 bg-slate-100 px-4 py-2 rounded-2xl border border-slate-200">
            <MapleLeaf className="w-4 h-4 text-canada-red" />
            <span className="text-sm font-bold text-slate-500">Session d'entraînement active</span>
          </div>

          <div className="flex items-center space-x-5 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-slate-900">Deepti BALAGOPAL</p>
              <p className="text-xs font-bold text-canada-red uppercase tracking-tighter">Candidat • Niveau C2</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-slate-600 font-black text-lg overflow-hidden">
              <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel-face.jpeg" alt="Avatar" />
            </div>
          </div>
        </header>
        <div className="p-4 md:p-10 overflow-auto relative">
          {/* Background Maple Leaf Watermark */}
          <div className="fixed bottom-10 right-10 opacity-[0.03] pointer-events-none -rotate-12">
            <MapleLeaf className="w-96 h-96 text-canada-red" />
          </div>
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
