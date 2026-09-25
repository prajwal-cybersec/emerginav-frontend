import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { createIncident } from '../api/incident.api';
import VoiceInput from '../components/VoiceInput';
import CategoryCartoon from '../components/CategoryCartoons';
import { Phone, WifiOff, AlertTriangle, ShieldCheck, Shield, Activity, MapPin, Globe } from 'lucide-react';

const CRITICAL_HELPLINES = [
  { name: '112 ERSS National Emergency', number: '112' },
  { name: '100 Police Control Room', number: '100' },
  { name: '108 Medical Ambulance', number: '108' },
  { name: '101 Fire & Rescue Service', number: '101' },
  { name: '1091 Women Safety Helpline', number: '1091' },
  { name: '181 Domestic Abuse Helpline', number: '181' },
  { name: '1930 Cyber Crime Fraud', number: '1930' },
  { name: '1098 Childline Protection', number: '1098' },
  { name: '1078 NDRF Disaster Relief', number: '1078' },
  { name: '14416 Tele-MANAS Mental Health', number: '14416' },
  { name: '14567 Elder Line Senior Citizens', number: '14567' },
  { name: '139 Railway Protection (RPF)', number: '139' },
  { name: '1033 National Highway Emergency', number: '1033' },
  { name: '1094 Missing Persons Helpline', number: '1094' },
  { name: '1800116117 Poison Information', number: '1800116117' },
];

export default function Landing() {
  const { t, language } = useLanguage();
  const { themeMode } = useAccessibility();
  const isLight = themeMode === 'light';

  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [locationPermission, setLocationPermission] = useState<'prompt' | 'granted' | 'denied' | 'checking'>('checking');

  // Drag-to-scroll state for the helplines container
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };
  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  // Build CATEGORIES inside component so labels use t()
  const CATEGORIES = [
    { labelKey: 'catPolice', prompt: 'Police emergency: ', icon: ShieldCheck },
    { labelKey: 'catMedical', prompt: 'Medical emergency: ', icon: Activity },
    { labelKey: 'catCybercrime', prompt: 'Cybercrime / online fraud: ', icon: Globe },
    { labelKey: 'catWomenSafety', prompt: 'Women safety threat: ', icon: AlertTriangle },
    { labelKey: 'catDisaster', prompt: 'Natural disaster: ', icon: AlertTriangle },
    { labelKey: 'catMentalHealth', prompt: 'Mental health crisis: ', icon: Activity },
    { labelKey: 'catFire', prompt: 'Fire emergency: ', icon: AlertTriangle },
    { labelKey: 'catChildSafety', prompt: 'Child missing / child safety emergency: ', icon: ShieldCheck },
  ];

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationPermission('denied');
      return;
    }
    setLocationPermission('checking');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: '',
        });
        setLocationPermission('granted');
      },
      (error) => {
        console.warn('Location access denied or unavailable:', error.message);
        setLocationPermission('denied');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check current permission state proactively
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        if (result.state === 'granted') {
          setLocationPermission('granted');
          requestLocation();
        } else if (result.state === 'denied') {
          setLocationPermission('denied');
        } else {
          // 'prompt' — ask for it
          setLocationPermission('prompt');
          requestLocation();
        }
        // Listen for permission changes
        result.onchange = () => {
          if (result.state === 'granted') {
            setLocationPermission('granted');
            requestLocation();
          } else if (result.state === 'denied') {
            setLocationPermission('denied');
          } else {
            setLocationPermission('prompt');
          }
        };
      });
    } else {
      // Fallback for browsers without Permissions API
      requestLocation();
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const mutation = useMutation({
    mutationFn: () => createIncident(description, location || undefined, language),
    onSuccess: (incident: any) => {
      navigate(`/incident/${incident.trackingNumber}`);
    },
  });

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (description.trim().length === 0) return;
    // If location is still being fetched, wait up to 5s for it
    if (locationPermission === 'checking') {
      let waited = 0;
      const poll = setInterval(() => {
        waited += 200;
        if (location || locationPermission !== 'checking' || waited >= 5000) {
          clearInterval(poll);
          mutation.mutate();
        }
      }, 200);
    } else {
      mutation.mutate();
    }
  };

  const handleCategoryClick = (prompt: string) => {
    setDescription(prompt);
    // Allow a tick for description state to update, then submit with location
    if (locationPermission === 'checking') {
      let waited = 0;
      const poll = setInterval(() => {
        waited += 200;
        if (location || locationPermission !== 'checking' || waited >= 5000) {
          clearInterval(poll);
          mutation.mutate();
        }
      }, 200);
    } else {
      setTimeout(() => mutation.mutate(), 0);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-outfit relative overflow-x-hidden ${
      isLight ? 'white-bg text-slate-900' : 'night-bg text-slate-100'
    }`}>
      <Navbar />

      {/* Floating SOS Button */}
      <a
        href="tel:112"
        className={`fixed bottom-6 right-6 z-50 p-4 shadow-2xl flex items-center gap-3 no-underline group ${
          isLight ? 'btn-light-sos' : 'btn-night-sos'
        }`}
        aria-label="Call 112 Emergency"
      >
        <Phone size={24} className="animate-bounce text-white" />
        <span className="hidden sm:inline font-extrabold text-sm tracking-wide">{t('dialSOS')}</span>
      </a>

      {isOffline && (
        <div className="w-full max-w-7xl mx-auto mt-4 px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-500/20 border border-amber-500/40 text-amber-900 px-5 py-4 rounded-2xl backdrop-blur-md flex items-center gap-4">
            <WifiOff size={28} className="flex-shrink-0 text-amber-600" />
            <div>
              <p className="font-bold text-base text-amber-900">⚠️ {t('offlineMode')}</p>
              <p className="text-sm opacity-90">{t('offlineWarningDetail')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-4 max-w-6xl mx-auto text-center w-full">
        {/* Glow Backdrop */}
        <div className={`absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
          isLight ? 'bg-blue-400/10' : 'bg-cyan-500/10'
        }`} />

        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-8 font-mono-tech shadow-sm ${
          isLight ? 'bg-blue-50 border border-blue-200 text-blue-700' : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
        }`}>
          <AlertTriangle size={14} className={isLight ? 'text-blue-600' : 'text-cyan-400'} />
          <span>⚡ {t('aiBadge')}</span>
        </div>

        <h1 className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight ${
          isLight ? 'text-slate-900' : 'text-white'
        }`}>
          {t('heroTitle1')}{' '}
          <span className={isLight ? 'text-gradient-cyan-light block sm:inline' : 'text-gradient-cyan block sm:inline'}>{t('heroTitle2')}</span>
        </h1>

        <p className={`text-base sm:text-xl max-w-2xl mx-auto mb-10 font-normal leading-relaxed ${
          isLight ? 'text-slate-600' : 'text-slate-400'
        }`}>
          {t('heroSubtitle')}
        </p>

        {/* Search / Voice Command Bar */}
        <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto relative mb-6">
          <div className={`p-2 sm:p-3 flex items-center gap-3 border transition-all shadow-xl ${
            isLight
              ? 'glass-card-white border-blue-200/80 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100'
              : 'glass-card-night border-cyan-500/30 focus-within:border-cyan-400 focus-within:shadow-[0_0_30px_rgba(56,189,248,0.3)]'
          }`}>
            <div className="pl-2">
              <VoiceInput onTranscript={(text: string) => setDescription((prev) => (prev ? prev + ' ' + text : text))} />
            </div>
            <input
              id="search-input"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className={`flex-1 bg-transparent px-2 py-3 focus:outline-none text-base sm:text-lg min-h-[48px] font-medium ${
                isLight ? 'text-slate-900 placeholder-slate-400' : 'text-white placeholder-slate-400'
              }`}
            />
            <button
              type="submit"
              disabled={mutation.isPending || description.trim().length === 0}
              className={`${
                isLight ? 'btn-light-primary' : 'btn-night-primary'
              } px-6 py-3.5 text-sm sm:text-base font-bold flex items-center gap-2 min-h-[48px] disabled:opacity-40 disabled:scale-100 disabled:shadow-none`}
            >
              {mutation.isPending ? t('submitting') : locationPermission === 'checking' ? '📍 Getting location...' : t('getHelp')}
              <span className="text-lg">▶</span>
            </button>
          </div>

          {mutation.isError && (
            <p className="text-red-600 mt-3 text-sm text-left font-medium bg-red-50 p-3 rounded-xl border border-red-200">
              ❌ {t('connectionError')}
            </p>
          )}
        </form>

        <p className={`text-xs sm:text-sm font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          🔒 {t('anonFiling')} • 🌐 {t('regionalLangs')} • 📶 {t('offlineReady')}
        </p>

        {/* Location Permission Banner */}
        {locationPermission === 'denied' && (
          <div className={`mt-4 flex items-center justify-center gap-3 px-5 py-3 rounded-2xl border text-sm font-semibold max-w-md mx-auto ${
            isLight
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}>
            <MapPin size={16} className="flex-shrink-0" />
            <span>Location access blocked. For accurate nearby responders,</span>
            <button
              onClick={() => {
                // On most browsers the only way to re-prompt is to have the user
                // manually reset site permissions; we open the guidance in the address bar
                requestLocation();
              }}
              className={`underline font-bold whitespace-nowrap ${
                isLight ? 'text-amber-700 hover:text-amber-900' : 'text-amber-300 hover:text-amber-100'
              }`}
            >
              enable location
            </button>
          </div>
        )}
        {locationPermission === 'granted' && location && (
          <div className={`mt-4 flex items-center justify-center gap-2 text-xs font-medium ${
            isLight ? 'text-emerald-700' : 'text-emerald-400'
          }`}>
            <MapPin size={13} />
            <span>📍 Location active — nearby responders will be found within 5km</span>
          </div>
        )}
      </section>

      {/* Critical Helplines Strip */}
      <section className={`w-full py-6 backdrop-blur-md border-y ${
        isLight ? 'bg-slate-100/90 border-slate-200' : 'bg-slate-900/80 border-slate-800/80'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className={`text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2 font-mono-tech ${
            isLight ? 'text-slate-600' : 'text-slate-400'
          }`}>
            <Phone size={14} className="text-red-500" />
            {t('helplinesTitle')}
          </h2>
          <div 
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className={`flex overflow-x-auto gap-3 pb-3 scrollbar-none select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {CRITICAL_HELPLINES.map((helpline) => (
              <a
                key={helpline.name}
                href={`tel:${helpline.number}`}
                draggable={false}
                className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all no-underline flex items-center gap-2 ${
                  isLight
                    ? 'bg-white hover:bg-blue-50 border border-slate-200 text-slate-800 hover:border-blue-300 shadow-sm'
                    : 'bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 hover:border-slate-500 text-slate-200 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {helpline.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-12">
          <h2 className={`text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t('categoriesTitle')}
          </h2>
          <p className={`text-base sm:text-lg max-w-xl mx-auto ${
            isLight ? 'text-slate-600' : 'text-slate-400'
          }`}>
            {t('categoriesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => {
            const label = t(category.labelKey as any);
            return (
              <button
                key={category.labelKey}
                onClick={() => handleCategoryClick(category.prompt)}
                className={`${
                  isLight ? 'glass-card-interactive-white' : 'glass-card-interactive-night'
                } p-5 sm:p-6 text-left flex flex-col justify-between group min-h-[160px] relative overflow-hidden`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-2xl transition-all ${
                    isLight ? 'bg-slate-100 border border-slate-200 group-hover:bg-blue-50 group-hover:border-blue-300' : 'bg-slate-900 border border-slate-700/60 group-hover:bg-slate-800 group-hover:border-cyan-500/40'
                  }`}>
                    <CategoryCartoon category={label} className="w-12 h-12" />
                  </div>
                  <span className={`text-[10px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded-full ${
                    isLight ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  }`}>
                    SOS
                  </span>
                </div>
                <div>
                  <h3 className={`font-extrabold text-base sm:text-lg transition-colors ${
                    isLight ? 'text-slate-900 group-hover:text-blue-600' : 'text-white group-hover:text-cyan-300'
                  }`}>
                    {label}
                  </h3>
                  <span className={`text-xs font-medium flex items-center gap-1 mt-0.5 ${
                    isLight ? 'text-slate-500 group-hover:text-blue-600' : 'text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {t('instantTriage')} <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Comprehensive Features Section */}
      <section className={`w-full py-20 border-t ${
        isLight ? 'bg-white border-slate-200' : 'bg-slate-950/90 border-slate-800/80'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`font-mono-tech text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
              isLight ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
            }`}>
              {t('featuresLabel')}
            </span>
            <h2 className={`text-3xl sm:text-5xl font-extrabold mt-4 mb-4 tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              {t('featuresTitle')}
            </h2>
            <p className={`text-base sm:text-lg ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              {t('featuresSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Feature 1 */}
            <div className={`p-8 transition-all ${isLight ? 'glass-card-white border-slate-200 hover:shadow-lg' : 'glass-card-night hover:border-cyan-500/40'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isLight ? 'bg-blue-50 border border-blue-200 text-blue-600' : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
              }`}>
                <Activity size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t('feat1Title')}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t('feat1Desc')}
              </p>
            </div>

            {/* Feature 2 */}
            <div className={`p-8 transition-all ${isLight ? 'glass-card-white border-slate-200 hover:shadow-lg' : 'glass-card-night hover:border-blue-500/40'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isLight ? 'bg-indigo-50 border border-indigo-200 text-indigo-600' : 'bg-blue-500/10 border border-blue-500/30 text-blue-400'
              }`}>
                <MapPin size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t('feat2Title')}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t('feat2Desc')}
              </p>
            </div>

            {/* Feature 3 */}
            <div className={`p-8 transition-all ${isLight ? 'glass-card-white border-slate-200 hover:shadow-lg' : 'glass-card-night hover:border-indigo-500/40'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isLight ? 'bg-purple-50 border border-purple-200 text-purple-600' : 'bg-indigo-500/10 border border-indigo-500/30 text-indigo-400'
              }`}>
                <Globe size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t('feat3Title')}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t('feat3Desc')}
              </p>
            </div>

            {/* Feature 4 */}
            <div className={`p-8 transition-all ${isLight ? 'glass-card-white border-slate-200 hover:shadow-lg' : 'glass-card-night hover:border-amber-500/40'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isLight ? 'bg-amber-50 border border-amber-200 text-amber-600' : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
              }`}>
                <WifiOff size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t('feat4Title')}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t('feat4Desc')}
              </p>
            </div>

            {/* Feature 5 */}
            <div className={`p-8 transition-all ${isLight ? 'glass-card-white border-slate-200 hover:shadow-lg' : 'glass-card-night hover:border-rose-500/40'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isLight ? 'bg-rose-50 border border-rose-200 text-rose-600' : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
              }`}>
                <Phone size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t('feat5Title')}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t('feat5Desc')}
              </p>
            </div>

            {/* Feature 6 */}
            <div className={`p-8 transition-all ${isLight ? 'glass-card-white border-slate-200 hover:shadow-lg' : 'glass-card-night hover:border-emerald-500/40'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                isLight ? 'bg-emerald-50 border border-emerald-200 text-emerald-600' : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
              }`}>
                <ShieldCheck size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t('feat6Title')}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {t('feat6Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`w-full py-8 text-center text-sm border-t ${
        isLight ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-slate-950 border-slate-900 text-slate-500'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield size={18} className={isLight ? 'text-blue-600' : 'text-cyan-400'} />
            <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-slate-300'}`}>{t('footerBrand')}</span>
          </div>
          <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
            {t('footerTagline')}
          </p>
        </div>
      </footer>
    </div>
  );
}