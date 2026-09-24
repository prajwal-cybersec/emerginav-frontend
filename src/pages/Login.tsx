import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import LanguageSelector from '../components/LanguageSelector';
import { useLanguage } from '../contexts/LanguageContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { loginWithGoogle } from '../api/auth.api';
import { Shield, Home } from 'lucide-react';

export default function Login() {
  const { t } = useLanguage();
  const { themeMode } = useAccessibility();
  const isLight = themeMode === 'light';

  useEffect(() => {
    document.title = `EmerginAV — ${t('login')}`;
  }, [t]);

  return (
    <div className={`min-h-screen flex flex-col font-outfit relative overflow-hidden ${isLight ? 'white-bg' : 'night-bg'}`}>
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between p-4 sm:px-6 absolute top-0 left-0 z-20">
        <Link to="/" className="flex items-center gap-2 no-underline group">
          <div className={`p-2 rounded-xl flex items-center justify-center transition-all ${
            isLight ? 'bg-white border border-blue-200 text-blue-600 shadow-sm' : 'bg-slate-900 border border-cyan-500/30 text-cyan-400'
          }`}>
            <Shield size={20} />
          </div>
          <span className={`text-xl font-extrabold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
            Emergin<span className={isLight ? 'text-gradient-cyan-light' : 'text-gradient-cyan'}>AV</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/" className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            isLight ? 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm' : 'bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800'
          }`}>
            <Home size={16} className={isLight ? 'text-blue-600' : 'text-cyan-400'} /> <span className="hidden sm:inline">{t('home')}</span>
          </Link>
          <LanguageSelector />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 z-10">
        <div className={`max-w-md w-full p-8 sm:p-10 text-center shadow-2xl relative overflow-hidden transition-all ${
          isLight ? 'glass-card-white border-blue-100/50' : 'glass-card-night border-cyan-900/30'
        }`}>
          {/* Decorative Background Glows */}
          <div className={`absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none ${
            isLight ? 'bg-blue-400' : 'bg-cyan-500'
          }`} />
          <div className={`absolute -bottom-24 -left-24 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none ${
            isLight ? 'bg-indigo-400' : 'bg-blue-600'
          }`} />

          <div className="relative z-10">
            <div className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-lg border ${
              isLight ? 'bg-gradient-to-br from-blue-50 to-white border-blue-100' : 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700/50'
            }`}>
              <Shield size={40} className={isLight ? 'text-blue-600' : 'text-cyan-400'} />
            </div>
            
            <h1 className={`text-3xl font-extrabold mb-3 tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {t('login')}
            </h1>
            
            <p className={`text-sm leading-relaxed mb-8 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              {t('heroSubtitle')}
            </p>

            <button
              onClick={loginWithGoogle}
              className={`w-full py-3.5 px-4 rounded-xl font-extrabold flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] ${
                isLight 
                  ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg' 
                  : 'bg-white hover:bg-slate-200 text-slate-900 shadow-lg shadow-white/10'
              }`}
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              <span>{t('login')} with Google</span>
            </button>

            <p className={`mt-6 text-xs font-medium flex items-center justify-center gap-1.5 ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
              🔒 Secure OAuth 2.0 Authentication
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}