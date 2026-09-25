import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../api/auth.api';
import { Home, Clock, LogOut, Shield, BookOpen } from 'lucide-react';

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

            {/* Uiverse.io animated Sun/Moon toggle */}
            <div
              className="toggleWrapper"
              style={{
                position: 'relative',
                top: 'auto',
                left: 'auto',
                transform: 'none',
                padding: 0,
                overflow: 'visible',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <style>{`
                .nav-toggle-input { position: absolute; left: -99em; }
                .nav-toggle-label {
                  cursor: pointer;
                  display: inline-block;
                  position: relative;
                  width: 72px;
                  height: 40px;
                  background-color: #83d8ff;
                  border-radius: 84px;
                  transition: background-color 200ms cubic-bezier(0.445,0.05,0.55,0.95);
                }
                .nav-toggle-label .nav-toggle__handler {
                  display: inline-block;
                  position: relative;
                  z-index: 1;
                  top: 3px;
                  left: 3px;
                  width: 34px;
                  height: 34px;
                  background-color: #ffcf96;
                  border-radius: 50px;
                  box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                  transition: all 400ms cubic-bezier(0.68,-0.55,0.265,1.55);
                  transform: rotate(-45deg);
                }
                .nav-toggle-label .crater {
                  position: absolute;
                  background-color: #e8cda5;
                  opacity: 0;
                  transition: opacity 200ms ease-in-out;
                  border-radius: 100%;
                }
                .nav-toggle-label .crater--1 { top: 14px; left: 7px; width: 4px; height: 4px; }
                .nav-toggle-label .crater--2 { top: 22px; left: 16px; width: 5px; height: 5px; }
                .nav-toggle-label .crater--3 { top: 8px; left: 19px; width: 6px; height: 6px; }
                .nav-toggle-label .nav-star {
                  position: absolute;
                  background-color: #fff;
                  transition: all 300ms cubic-bezier(0.445,0.05,0.55,0.95);
                  border-radius: 50%;
                }
                .nav-toggle-label .nav-star--1 { top: 8px; left: 26px; z-index: 0; width: 22px; height: 2px; }
                .nav-toggle-label .nav-star--2 { top: 14px; left: 20px; z-index: 1; width: 22px; height: 2px; }
                .nav-toggle-label .nav-star--3 { top: 21px; left: 30px; z-index: 0; width: 22px; height: 2px; }
                .nav-toggle-label .nav-star--4,
                .nav-toggle-label .nav-star--5,
                .nav-toggle-label .nav-star--6 {
                  opacity: 0;
                  transition: all 300ms 0 cubic-bezier(0.445,0.05,0.55,0.95);
                }
                .nav-toggle-label .nav-star--4 { top: 12px; left: 8px; z-index: 0; width: 2px; height: 2px; transform: translate3d(3px,0,0); }
                .nav-toggle-label .nav-star--5 { top: 24px; left: 13px; z-index: 0; width: 3px; height: 3px; transform: translate3d(3px,0,0); }
                .nav-toggle-label .nav-star--6 { top: 27px; left: 21px; z-index: 0; width: 2px; height: 2px; transform: translate3d(3px,0,0); }
                .nav-toggle-input:checked + .nav-toggle-label { background-color: #749dd6; }
                .nav-toggle-input:checked + .nav-toggle-label .nav-toggle__handler {
                  background-color: #ffe5b5;
                  transform: translate3d(32px,0,0) rotate(0);
                }
                .nav-toggle-input:checked + .nav-toggle-label .crater { opacity: 1; }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--1 { width: 2px; height: 2px; }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--2 { width: 3px; height: 3px; transform: translate3d(-4px,0,0); }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--3 { width: 2px; height: 2px; transform: translate3d(-5px,0,0); }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--4,
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--5,
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--6 { opacity: 1; transform: translate3d(0,0,0); }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--4 { transition: all 300ms 200ms cubic-bezier(0.445,0.05,0.55,0.95); }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--5 { transition: all 300ms 300ms cubic-bezier(0.445,0.05,0.55,0.95); }
                .nav-toggle-input:checked + .nav-toggle-label .nav-star--6 { transition: all 300ms 400ms cubic-bezier(0.445,0.05,0.55,0.95); }
              `}</style>
              <input
                className="nav-toggle-input"
                id="nav-dn"
                type="checkbox"
                checked={!isLight}
                onChange={toggleThemeMode}
                aria-label={isLight ? 'Switch to Night Mode' : 'Switch to Day Mode'}
              />
              <label className="nav-toggle-label" htmlFor="nav-dn">
                <span className="nav-toggle__handler">
                  <span className="crater crater--1"></span>
                  <span className="crater crater--2"></span>
                  <span className="crater crater--3"></span>
                </span>
                <span className="nav-star nav-star--1"></span>
                <span className="nav-star nav-star--2"></span>
                <span className="nav-star nav-star--3"></span>
                <span className="nav-star nav-star--4"></span>
                <span className="nav-star nav-star--5"></span>
                <span className="nav-star nav-star--6"></span>
              </label>
            </div>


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
