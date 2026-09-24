import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../api/auth.api';
import { Home, Clock, Sun, Moon, LogOut, Shield, BookOpen } from 'lucide-react';

const Navbar = () => {
  const { themeMode, toggleThemeMode } = useAccessibility();
  const { t } = useLanguage();
  const { user } = useAuth();

  const isLight = themeMode === 'light';

  return (
    <header className={`sticky top-0 z-50 w-full font-outfit backdrop-blur-xl transition-colors duration-300 ${
      isLight ? 'bg-white/95 border-b border-slate-200/90 shadow-sm text-slate-900' : 'bg-slate-950/90 border-b border-slate-800/80 shadow-lg text-white'
    }`}>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 no-underline group">
            <div className="relative">
              <div className={`absolute -inset-1 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300 ${
                isLight ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-cyan-500 to-blue-600'
              }`} />
              <div className={`relative p-2 rounded-xl flex items-center justify-center ${
                isLight ? 'bg-white border border-blue-200 text-blue-600' : 'bg-slate-900 border border-cyan-500/30 text-cyan-400'
              }`}>
                <Shield size={24} className={isLight ? 'text-blue-600' : 'text-cyan-400'} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-1.5 ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>
                Emergin<span className={isLight ? 'text-gradient-cyan-light' : 'text-gradient-cyan'}>AV</span>
                <span className={`text-[10px] font-mono-tech px-2 py-0.5 rounded-full font-bold ${
                  isLight ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                }`}>
                  AI v2.0
                </span>
              </span>
            </div>
          </Link>

          {/* Nav Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className={`flex items-center gap-2 transition-all px-3 py-2 rounded-xl no-underline text-sm font-semibold min-h-[44px] ${
                isLight ? 'text-slate-700 hover:text-blue-600 hover:bg-slate-100' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Home size={18} className={isLight ? 'text-blue-600' : 'text-cyan-400'} />
              <span className="hidden sm:inline">{t('home')}</span>
            </Link>

            <Link
              to="/history"
              className={`flex items-center gap-2 transition-all px-3 py-2 rounded-xl no-underline text-sm font-semibold min-h-[44px] ${
                isLight ? 'text-slate-700 hover:text-blue-600 hover:bg-slate-100' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Clock size={18} className={isLight ? 'text-indigo-600' : 'text-indigo-400'} />
              <span className="hidden sm:inline">{t('history')}</span>
            </Link>

            <Link
              to="/documents"
              className={`flex items-center gap-2 transition-all px-3 py-2 rounded-xl no-underline text-sm font-semibold min-h-[44px] ${
                isLight ? 'text-slate-700 hover:text-blue-600 hover:bg-slate-100' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen size={18} className={isLight ? 'text-purple-600' : 'text-purple-400'} />
              <span className="hidden sm:inline">Docs</span>
            </Link>

            <LanguageSelector />

            {/* Day / Night Theme Mode Toggle */}
            <button
              onClick={toggleThemeMode}
              className={`flex items-center justify-center min-h-[44px] px-3 py-2 rounded-xl transition-all border text-xs font-bold gap-1.5 ${
                isLight
                  ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300/80 shadow-sm'
                  : 'bg-slate-900 hover:bg-slate-800 text-cyan-400 border-cyan-500/30 shadow-sm'
              }`}
              aria-label={isLight ? 'Switch to Night Mode' : 'Switch to Day Mode (White Theme)'}
              title={isLight ? 'Switch to Night Mode' : 'Switch to Day Mode (White Theme)'}
            >
              {isLight ? (
                <>
                  <Sun size={18} className="text-amber-500" />
                  <span className="hidden md:inline">{t('dayMode')}</span>
                </>
              ) : (
                <>
                  <Moon size={18} className="text-cyan-400" />
                  <span className="hidden md:inline">{t('nightMode')}</span>
                </>
              )}
            </button>


            {user ? (
              <div className="flex items-center gap-2 ml-1">
                {user.avatarUrl && (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-slate-300 shadow-sm"
                  />
                )}
                <button
                  onClick={logout}
                  className="flex items-center justify-center min-h-[44px] w-[44px] p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 border border-red-300 transition-all"
                  aria-label="Logout"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className={`${
                  isLight ? 'btn-light-primary' : 'btn-night-primary'
                } px-5 py-2 text-sm font-bold no-underline min-h-[44px] flex items-center justify-center`}
              >
                {t('login')}
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
