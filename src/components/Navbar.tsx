import React from 'react';
import { Shield, Settings, LogOut, UserCheck } from 'lucide-react';
import { TournamentInfo } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
  onOpenAdminLogin: () => void;
  tournamentInfo: TournamentInfo;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  isAdminLoggedIn,
  onLogout,
  onOpenAdminLogin,
  tournamentInfo
}: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'register', label: 'Register' },
    { id: 'rules', label: 'Rules' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'announcements', label: 'Announcements' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'faq', label: 'FAQ' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <div 
          onClick={() => setCurrentTab('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="navbar-logo-container"
        >
          <div className="w-10 h-10 rounded-lg overflow-hidden border border-amber-500/40 p-0.5 bg-black group-hover:border-amber-400 transition-all duration-300">
            <img
              src={tournamentInfo.logoUrl || "/assets/input_file_0.png"}
              alt="VCL Logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 uppercase font-display">
                VCL Season 2
              </span>
              <Shield className="w-3.5 h-3.5 text-red-500 fill-red-500/10 animate-pulse" />
            </div>
            <p className="text-[9px] tracking-widest text-slate-400 uppercase font-mono font-bold leading-none mt-0.5">
              Vishwa Cricket League
            </p>
          </div>
        </div>

        {/* Navigation Items (Desktop) */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-lg border border-slate-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              id={`nav-item-${item.id}`}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all duration-300 uppercase font-display cursor-pointer ${
                currentTab === item.id
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-md font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right CTA / Admin Integration */}
        <div className="flex items-center gap-2">
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-1 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-red-500/30">
              <button
                onClick={() => setCurrentTab('admin')}
                id="nav-admin-dashboard-btn"
                className={`flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase font-display transition-colors cursor-pointer ${
                  currentTab === 'admin' ? 'text-red-400' : 'text-slate-300 hover:text-red-400'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                Admin Panel
              </button>
              <div className="w-px h-4 bg-slate-800 mx-1.5" />
              <button
                onClick={onLogout}
                id="nav-logout-btn"
                className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                title="Logout Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              id="nav-admin-login-btn"
              className="flex items-center gap-1 bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wider text-slate-300 hover:text-amber-400 transition-all duration-300 uppercase font-display cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              Admin
            </button>
          )}

          {/* Quick Registration Button (Desktop only) */}
          {currentTab !== 'register' && currentTab !== 'admin' && (
            <button
              onClick={() => setCurrentTab('register')}
              id="nav-register-cta-btn"
              className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 bg-gradient-to-r from-red-500 to-crimson-600 hover:from-red-400 hover:to-crimson-500 text-white text-[11px] font-black tracking-wider rounded-lg transition-all duration-300 glow-button-red uppercase font-display cursor-pointer"
            >
              Register Now
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Bar (Bottom pinned or quick touch row) */}
      <div className="md:hidden flex justify-around items-center mt-2.5 pt-2 border-t border-slate-900 bg-slate-950/20">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id)}
            id={`nav-item-mobile-${item.id}`}
            className={`text-[10px] font-bold tracking-wider transition-all duration-200 uppercase font-display pb-1 ${
              currentTab === item.id
                ? 'text-amber-400 border-b-2 border-amber-500 font-extrabold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
