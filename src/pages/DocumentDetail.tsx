import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { documents, CATEGORY_META, type ProcessStep } from '../data/documentsData';
import { ArrowLeft, ExternalLink, Clock, DollarSign, CheckCircle2, AlertTriangle, AlertOctagon, Phone, Link as LinkIcon, Info, FileText } from 'lucide-react';

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { themeMode } = useAccessibility();
  const isLight = themeMode === 'light';

  const [activeTab, setActiveTab] = useState<'online' | 'offline'>('online');

  const doc = documents.find((d) => d.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!doc) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center font-outfit ${isLight ? 'white-bg text-slate-900' : 'night-bg text-slate-100'}`}>
        <Navbar />
        <div className="text-center p-8">
          <AlertTriangle size={48} className={`mx-auto mb-4 ${isLight ? 'text-amber-500' : 'text-amber-400'}`} />
          <h1 className="text-2xl font-bold mb-2">Document Not Found</h1>
          <p className={`mb-6 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>The document guide you are looking for does not exist.</p>
          <button onClick={() => navigate('/documents')} className={`px-6 py-2 rounded-xl font-bold ${isLight ? 'btn-light-primary' : 'btn-night-primary'}`}>
            Return to Guide
          </button>
        </div>
      </div>
    );
  }

  const meta = CATEGORY_META[doc.category];
  const hasOnline = doc.onlineSteps && doc.onlineSteps.length > 0;
  const hasOffline = doc.offlineSteps && doc.offlineSteps.length > 0;

  // Render a process step
  const renderStep = (step: ProcessStep) => (
    <div key={step.step} className="flex items-start gap-4 mb-6 relative">
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold font-mono-tech z-10 ${
        isLight ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-cyan-900/50 text-cyan-400 border border-cyan-500/50'
      }`}>
        {step.step}
      </div>
      <div className={`flex-1 pt-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
        <h4 className={`font-bold mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>{step.title}</h4>
        <p className="text-sm leading-relaxed">{step.detail}</p>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col font-outfit pb-20 ${isLight ? 'white-bg text-slate-900' : 'night-bg text-slate-100'}`}>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8 w-full">
        {/* Back Button */}
        <button
          onClick={() => navigate('/documents')}
          className={`flex items-center gap-2 text-sm font-semibold mb-6 hover:underline ${isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <ArrowLeft size={16} /> Back to Document Guide
        </button>

        {/* Header Section */}
        <header className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-[10px] font-bold font-mono-tech px-2.5 py-1 rounded-full uppercase border ${
              isLight ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}>
              {meta.emoji} {meta.label}
            </span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 flex items-center gap-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
            <span>{doc.emoji}</span> {doc.name}
          </h1>
          <p className={`text-lg sm:text-xl leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
            {doc.shortDesc}
          </p>
        </header>

        {/* Info Grid (Time & Fees) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className={`p-5 rounded-2xl border flex items-start gap-4 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900 border-slate-800'}`}>
            <Clock className={isLight ? 'text-blue-500' : 'text-cyan-400'} size={24} />
            <div>
              <h3 className={`text-sm font-bold uppercase tracking-wide font-mono-tech mb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Processing Time</h3>
              <p className={`text-sm font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>{doc.processingTime}</p>
            </div>
          </div>
          <div className={`p-5 rounded-2xl border flex items-start gap-4 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900 border-slate-800'}`}>
            <DollarSign className={isLight ? 'text-emerald-500' : 'text-emerald-400'} size={24} />
            <div>
              <h3 className={`text-sm font-bold uppercase tracking-wide font-mono-tech mb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Estimated Fees</h3>
              <p className={`text-sm font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>{doc.fees}</p>
            </div>
          </div>
        </div>

        {/* Eligibility & Required Docs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Eligibility */}
          <section>
            <h2 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              <Info size={20} className={isLight ? 'text-blue-600' : 'text-cyan-400'} /> Who Needs It & Eligibility
            </h2>
            <p className={`text-sm mb-4 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{doc.whoNeeds}</p>
            <ul className="space-y-3">
              {doc.eligibility.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className={`mt-0.5 flex-shrink-0 ${isLight ? 'text-emerald-500' : 'text-emerald-400'}`} />
                  <span className={`text-sm ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Required Docs */}
          <section className={`p-6 rounded-2xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/50 border-slate-700'}`}>
            <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              <FileText size={20} className={isLight ? 'text-blue-600' : 'text-cyan-400'} /> Required Documents
            </h2>
            <ul className="space-y-3">
              {doc.requiredDocs.map((docItem, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${isLight ? 'bg-slate-400' : 'bg-slate-500'}`} />
                  <span className={`text-sm ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{docItem}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Application Process */}
        <section className={`mb-12 p-6 sm:p-8 rounded-3xl border ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <h2 className={`text-2xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>How to Apply</h2>
            
            {/* Online/Offline Toggle */}
            {hasOnline && hasOffline && (
              <div className={`flex p-1 rounded-xl font-medium text-sm border ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                <button
                  onClick={() => setActiveTab('online')}
                  className={`px-4 py-1.5 rounded-lg transition-colors ${activeTab === 'online' ? (isLight ? 'bg-white shadow-sm text-slate-900' : 'bg-slate-700 text-white') : (isLight ? 'text-slate-500 hover:text-slate-700' : 'text-slate-400 hover:text-slate-200')}`}
                >
                  Online
                </button>
                <button
                  onClick={() => setActiveTab('offline')}
                  className={`px-4 py-1.5 rounded-lg transition-colors ${activeTab === 'offline' ? (isLight ? 'bg-white shadow-sm text-slate-900' : 'bg-slate-700 text-white') : (isLight ? 'text-slate-500 hover:text-slate-700' : 'text-slate-400 hover:text-slate-200')}`}
                >
                  Offline (In-person)
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            {/* Vertical connecting line for steps */}
            <div className={`absolute left-4 top-4 bottom-4 w-px ${isLight ? 'bg-slate-200' : 'bg-slate-700'}`} />
            
            <div className="space-y-2">
              {activeTab === 'online' && hasOnline && doc.onlineSteps.map(renderStep)}
              {activeTab === 'offline' && hasOffline && doc.offlineSteps.map(renderStep)}
              {(!hasOnline && activeTab === 'online') && <p className="text-sm italic pl-12 text-slate-500">Online application is not available for this document.</p>}
              {(!hasOffline && activeTab === 'offline') && <p className="text-sm italic pl-12 text-slate-500">Offline application is not available for this document.</p>}
            </div>
          </div>

          {/* Official Portal CTA */}
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
            <p className={`text-sm font-semibold mb-3 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Official Government Portal:</p>
            <a
              href={doc.officialPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base w-full sm:w-auto ${isLight ? 'btn-light-primary' : 'btn-night-primary'}`}
            >
              {doc.officialPortal.label}
              <ExternalLink size={18} />
            </a>
            <p className={`text-xs mt-3 ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
              Link: <span className="underline">{doc.officialPortal.url}</span>
            </p>
          </div>
        </section>

        {/* Important Notes */}
        {doc.notes && doc.notes.length > 0 && (
          <section className="mb-12">
            <h2 className={`text-xl font-bold mb-4 ${isLight ? 'text-slate-900' : 'text-white'}`}>Important Notes</h2>
            <ul className="space-y-3">
              {doc.notes.map((note, idx) => (
                <li key={idx} className={`flex items-start gap-3 p-4 rounded-xl text-sm leading-relaxed border ${
                  isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-800/30 border-slate-700/60 text-slate-300'
                }`}>
                  <AlertTriangle size={16} className={`mt-0.5 flex-shrink-0 ${isLight ? 'text-amber-500' : 'text-amber-400'}`} />
                  {note}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* IF LOST SECTION (Distinct Styling) */}
        {doc.ifLost && (
          <section className={`p-6 sm:p-8 rounded-3xl border ${isLight ? 'bg-amber-50 border-amber-200' : 'bg-amber-950/20 border-amber-500/30'}`}>
            <div className="flex items-center gap-3 mb-6">
              <AlertOctagon size={28} className={isLight ? 'text-amber-600' : 'text-amber-500'} />
              <h2 className={`text-2xl font-extrabold ${isLight ? 'text-amber-900' : 'text-amber-400'}`}>What to do if Lost</h2>
            </div>

            <div className="space-y-6">
              {/* Immediate Steps */}
              <div>
                <h3 className={`font-bold mb-2 ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>Immediate Action Steps</h3>
                <ul className="space-y-2">
                  {doc.ifLost.immediateSteps.map((step, idx) => (
                    <li key={idx} className={`flex items-start gap-2 text-sm ${isLight ? 'text-amber-900/80' : 'text-amber-100/70'}`}>
                      <span className="font-bold text-amber-500 mt-0.5">•</span> {step}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Block/Deactivate */}
              {doc.ifLost.blockOrDeactivate && (
                <div>
                  <h3 className={`font-bold mb-2 ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>How to Block/Deactivate</h3>
                  <p className={`text-sm leading-relaxed ${isLight ? 'text-amber-900/80' : 'text-amber-100/70'}`}>{doc.ifLost.blockOrDeactivate}</p>
                </div>
              )}

              {/* Duplicate Process */}
              <div>
                <h3 className={`font-bold mb-2 ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>Getting a Duplicate/Replacement</h3>
                <ul className="space-y-2">
                  {doc.ifLost.duplicateProcess.map((step, idx) => (
                    <li key={idx} className={`flex items-start gap-2 text-sm ${isLight ? 'text-amber-900/80' : 'text-amber-100/70'}`}>
                      <span className="font-bold text-amber-500 mt-0.5">•</span> {step}
                    </li>
                  ))}
                </ul>
                <p className={`text-sm mt-3 italic ${isLight ? 'text-amber-700' : 'text-amber-200/50'}`}>Note: {doc.ifLost.differFromFresh}</p>
              </div>

              {/* Contacts / Links */}
              <div className={`mt-6 p-4 rounded-xl flex flex-col sm:flex-row gap-4 sm:items-center justify-between border ${
                isLight ? 'bg-white border-amber-200' : 'bg-slate-900/50 border-amber-500/20'
              }`}>
                {doc.ifLost.helpline && (
                  <div className="flex items-center gap-2">
                    <Phone size={16} className={isLight ? 'text-amber-600' : 'text-amber-400'} />
                    <span className={`text-sm font-semibold ${isLight ? 'text-amber-900' : 'text-amber-100'}`}>{doc.ifLost.helpline}</span>
                  </div>
                )}
                {doc.ifLost.reportingPortal && (
                  <a
                    href={doc.ifLost.reportingPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-sm font-bold hover:underline ${isLight ? 'text-amber-700' : 'text-amber-400'}`}
                  >
                    <LinkIcon size={16} />
                    {doc.ifLost.reportingPortal.label}
                  </a>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
