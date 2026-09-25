import Navbar from '../components/Navbar';
import { offlineGuidance } from '../data/offlineData';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Phone, AlertTriangle, Share2, Copy, Check, Save, Pencil } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getIncidentByTrackingId, updateIncidentDetails } from '../api/incident.api';
import { getNearbyStations } from '../api/resource.api';
import EmergencyMap from '../components/EmergencyMap';

export default function IncidentDispatch() {
  const { trackingId } = useParams();
  const { themeMode } = useAccessibility();
  const isLight = themeMode === 'light';

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const { data: incident, isLoading, isError } = useQuery({
    queryKey: ['incident', trackingId],
    queryFn: () => getIncidentByTrackingId(trackingId!),
    enabled: !!trackingId,
    staleTime: 0,
  });

  // Editable details state
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [detailsForm, setDetailsForm] = useState({
    victimStatus: '',
    suspectInfo: '',
    stolenAssets: '',
  });
  const [detailsSaved, setDetailsSaved] = useState(false);
  const queryClient = useQueryClient();

  // Sync form state when incident loads
  useEffect(() => {
    if (incident?.extractedDetails) {
      setDetailsForm({
        victimStatus: incident.extractedDetails.victimStatus || '',
        suspectInfo: incident.extractedDetails.suspectInfo || '',
        stolenAssets: incident.extractedDetails.stolenAssets || '',
      });
    }
  }, [incident]);

  const detailsMutation = useMutation({
    mutationFn: (details: { victimStatus?: string; suspectInfo?: string; stolenAssets?: string }) =>
      updateIncidentDetails(trackingId!, details),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incident', trackingId] });
      setIsEditingDetails(false);
      setDetailsSaved(true);
      setTimeout(() => setDetailsSaved(false), 2500);
    },
  });


  const { data: stations } = useQuery({
    queryKey: ['stations', incident?.location?.lat, incident?.location?.lng, incident?.category],
    queryFn: () => getNearbyStations(incident?.location?.lat || 20.5937, incident?.location?.lng || 78.9629, incident!.category),
    enabled: !!incident,
    staleTime: 10 * 60 * 1000,
  });

  const handleShare = async () => {
    if (!incident) return;
    const shareData = {
      title: `EmerginAV — ${incident.category.replace('_', ' ').toUpperCase()}`,
      text: `Emergency Guidance (Tracking #${incident.trackingNumber}):\nDial: ${incident.assignedHelpline}\nSteps: ${incident.actionSteps.slice(0, 2).join('; ')}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.warn('Share cancelled or failed:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopySummary = () => {
    if (!incident) return;
    const summary = `🚨 *EmerginAV Emergency Alert*\nTracking ID: ${incident.trackingNumber}\nCategory: ${incident.category.replace('_', ' ').toUpperCase()}\nUrgency: ${incident.urgencyScore}\nHelpline to Dial: ${incident.assignedHelpline}\n\n*Action Steps:*\n${incident.actionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nTrack status: ${window.location.href}`;
    navigator.clipboard.writeText(summary);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen flex flex-col font-outfit ${isLight ? 'white-bg text-slate-900' : 'night-bg text-white'}`}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className={`p-8 text-center max-w-sm shadow-2xl ${
            isLight ? 'glass-card-white border-blue-200' : 'glass-card-night border border-cyan-500/30'
          }`}>
            <p className={`font-mono-tech text-sm animate-pulse ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>
              LOADING DISPATCH COMMAND CENTER...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !incident) {
    return (
      <div className={`min-h-screen flex flex-col font-outfit ${isLight ? 'white-bg text-slate-900' : 'night-bg text-white'}`}>
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className={`p-8 text-center max-w-md shadow-2xl ${
            isLight ? 'glass-card-white border-red-200' : 'glass-card-night border border-red-500/30'
          }`}>
            <p className="text-red-600 font-bold text-lg mb-1">❌ Incident Record Not Found</p>
            <p className={`text-sm font-mono-tech ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Tracking ID: {trackingId}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col font-outfit pb-16 ${isLight ? 'white-bg text-slate-900' : 'night-bg text-white'}`}>
      <Navbar />
      <div className="px-4 py-8 max-w-4xl mx-auto w-full">
        {/* Top Tracking Info Card */}
        <div className={`p-6 mb-6 ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className={`text-xs font-mono-tech font-bold uppercase tracking-wider ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>
                INCIDENT TRACKING NUMBER
              </p>
              <p className={`font-mono-tech text-xl sm:text-2xl font-bold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                {incident.trackingNumber}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold font-mono-tech tracking-wider uppercase ${
                isLight ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-red-950/80 text-rose-300 border border-red-500/40'
              }`}>
                URGENCY: {incident.urgencyScore}
              </span>
            </div>
          </div>
        </div>

        {/* Immediate Hotline Calling Card */}
        <a
          href={`tel:${incident.assignedHelpline}`}
          className={`${isLight ? 'btn-light-sos' : 'btn-night-sos'} p-6 sm:p-8 rounded-2xl mb-8 flex items-center justify-center gap-4 no-underline group shadow-2xl block text-center`}
        >
          <Phone size={32} className="animate-bounce text-white shrink-0" />
          <span className="text-white font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight">
            DIAL {incident.assignedHelpline} IMMEDIATELY
          </span>
        </a>

        {/* Category Header */}
        <div className={`flex items-center gap-2 mb-6 font-medium text-sm sm:text-base p-4 rounded-xl shadow-md border ${
          isLight ? 'glass-card-white border-slate-200 text-slate-800' : 'glass-card-night border-slate-700/60 text-slate-300'
        }`}>
          <AlertTriangle size={18} className="text-amber-500 shrink-0" />
          <span className={`font-bold uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>
            CATEGORY: {incident.category.replace('_', ' ')}
          </span>
        </div>

        {/* Action Steps Card */}
        <div className={`p-6 sm:p-8 mb-8 ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
            <span className={`w-2.5 h-2.5 rounded-full animate-ping ${isLight ? 'bg-blue-600' : 'bg-cyan-400'}`} />
            Required Action Protocol
          </h2>
          <ol className="space-y-4">
            {incident.actionSteps.map((step, idx) => (
              <li key={idx} className={`flex gap-4 text-base font-medium p-4 rounded-xl border ${
                isLight ? 'bg-slate-50 text-slate-800 border-slate-200' : 'bg-slate-900/60 text-slate-200 border-slate-700/50'
              }`}>
                <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-sm flex items-center justify-center shadow-md">
                  {idx + 1}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Nearby Response GIS Map Card */}
        <div className={`p-6 sm:p-8 mb-8 ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
            <span className={isLight ? 'text-blue-600' : 'text-cyan-400'}>📡</span> Nearby Emergency Response Units (5km Radar)
          </h2>
          <div className={`rounded-2xl overflow-hidden border shadow-lg ${isLight ? 'border-slate-200' : 'border-slate-700/60'}`}>
            <EmergencyMap
              centerLat={incident.location?.lat || 20.5937}
              centerLng={incident.location?.lng || 78.9629}
              stations={stations || []}
            />
          </div>
          {(!incident.location?.lat || !incident.location?.lng) && (
            <p className={`text-xs mt-3 italic ${isLight ? 'text-amber-600' : 'text-amber-400'}`}>
              ⚠️ Precise location unavailable. Showing national emergency response grid instead.
            </p>
          )}
          {stations && stations.length === 0 && (
            <p className={`text-xs mt-3 italic ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              ⚠️ Station data updating. Refresh page if nearest units do not load immediately.
            </p>
          )}
        </div>

        {/* Details on Record — Editable */}
        <div className={`p-6 sm:p-8 mb-8 ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>Incident Details on Record</h2>
            {!isEditingDetails ? (
              <button
                onClick={() => setIsEditingDetails(true)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                  isLight
                    ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                    : 'bg-blue-950/50 text-blue-400 hover:bg-blue-900/50 border border-blue-500/30'
                }`}
              >
                <Pencil size={13} /> Edit Details
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsEditingDetails(false);
                    // Reset form to current incident data
                    if (incident?.extractedDetails) {
                      setDetailsForm({
                        victimStatus: incident.extractedDetails.victimStatus || '',
                        suspectInfo: incident.extractedDetails.suspectInfo || '',
                        stolenAssets: incident.extractedDetails.stolenAssets || '',
                      });
                    }
                  }}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                    isLight
                      ? 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-600'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => detailsMutation.mutate(detailsForm)}
                  disabled={detailsMutation.isPending}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                    isLight
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                      : 'bg-emerald-950/50 text-emerald-400 hover:bg-emerald-900/50 border border-emerald-500/30'
                  }`}
                >
                  <Save size={13} /> {detailsMutation.isPending ? 'Saving...' : 'Save'}
                </button>
              </div>
            )}
          </div>
          {detailsSaved && (
            <div className={`flex items-center gap-2 mb-3 text-xs font-semibold px-3 py-2 rounded-lg ${
              isLight ? 'bg-emerald-50 text-emerald-700' : 'bg-emerald-950/40 text-emerald-400'
            }`}>
              <Check size={14} /> Details saved successfully
            </div>
          )}
          <div className="space-y-3 text-sm">
            <div className={`flex justify-between items-center border-b pb-2 ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>Incident Status:</span>
              <span className={`font-bold font-mono-tech uppercase px-3 py-1 rounded-full border ${
                isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-950/60 text-emerald-400 border-emerald-500/40'
              }`}>
                {incident.status || 'Active / Transmitted'}
              </span>
            </div>
            <div className={`flex justify-between items-center border-b pb-2 ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <span className={`${isLight ? 'text-slate-500' : 'text-slate-400'} shrink-0 mr-3`}>Victim Condition:</span>
              {isEditingDetails ? (
                <input
                  type="text"
                  value={detailsForm.victimStatus}
                  onChange={(e) => setDetailsForm(prev => ({ ...prev, victimStatus: e.target.value }))}
                  placeholder="e.g. Injured, conscious, bleeding from head"
                  className={`flex-1 max-w-[260px] text-right text-sm px-3 py-1.5 rounded-lg border outline-none transition-all ${
                    isLight
                      ? 'bg-white text-slate-900 border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 placeholder:text-slate-400'
                      : 'bg-slate-800 text-slate-200 border-blue-500/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/30 placeholder:text-slate-500'
                  }`}
                />
              ) : (
                <span className={`font-semibold ${incident.extractedDetails?.victimStatus ? (isLight ? 'text-slate-900' : 'text-slate-200') : (isLight ? 'text-amber-600' : 'text-amber-400')}`}>
                  {incident.extractedDetails?.victimStatus || '⚠ Click Edit to fill in'}
                </span>
              )}
            </div>
            <div className={`flex justify-between items-center border-b pb-2 ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <span className={`${isLight ? 'text-slate-500' : 'text-slate-400'} shrink-0 mr-3`}>Suspect Info:</span>
              {isEditingDetails ? (
                <input
                  type="text"
                  value={detailsForm.suspectInfo}
                  onChange={(e) => setDetailsForm(prev => ({ ...prev, suspectInfo: e.target.value }))}
                  placeholder="e.g. Male, ~30 yrs, wearing black jacket"
                  className={`flex-1 max-w-[260px] text-right text-sm px-3 py-1.5 rounded-lg border outline-none transition-all ${
                    isLight
                      ? 'bg-white text-slate-900 border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 placeholder:text-slate-400'
                      : 'bg-slate-800 text-slate-200 border-blue-500/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/30 placeholder:text-slate-500'
                  }`}
                />
              ) : (
                <span className={`font-semibold ${incident.extractedDetails?.suspectInfo ? (isLight ? 'text-slate-900' : 'text-slate-200') : (isLight ? 'text-amber-600' : 'text-amber-400')}`}>
                  {incident.extractedDetails?.suspectInfo || '⚠ Click Edit to fill in'}
                </span>
              )}
            </div>
            <div className="flex justify-between items-center">
              <span className={`${isLight ? 'text-slate-500' : 'text-slate-400'} shrink-0 mr-3`}>Assets Involved / Stolen:</span>
              {isEditingDetails ? (
                <input
                  type="text"
                  value={detailsForm.stolenAssets}
                  onChange={(e) => setDetailsForm(prev => ({ ...prev, stolenAssets: e.target.value }))}
                  placeholder="e.g. iPhone 15, gold chain, laptop bag"
                  className={`flex-1 max-w-[260px] text-right text-sm px-3 py-1.5 rounded-lg border outline-none transition-all ${
                    isLight
                      ? 'bg-white text-slate-900 border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 placeholder:text-slate-400'
                      : 'bg-slate-800 text-slate-200 border-blue-500/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/30 placeholder:text-slate-500'
                  }`}
                />
              ) : (
                <span className={`font-semibold ${incident.extractedDetails?.stolenAssets ? (isLight ? 'text-slate-900' : 'text-slate-200') : (isLight ? 'text-amber-600' : 'text-amber-400')}`}>
                  {incident.extractedDetails?.stolenAssets || '⚠ Click Edit to fill in'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Original Report */}
        <div className={`p-6 mb-8 ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <h2 className={`text-xs font-mono-tech font-bold uppercase tracking-wider mb-2 ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>
            Original Narrative Report
          </h2>
          <p className={`text-base italic leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>&quot;{incident.rawDescription}&quot;</p>
        </div>

        {/* Share Section */}
        <div className={`p-6 sm:p-8 ${isLight ? 'glass-card-white' : 'glass-card-night'}`}>
          <h2 className={`text-xl font-bold mb-2 flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
            <Share2 size={20} className={isLight ? 'text-blue-600' : 'text-cyan-400'} /> Transmit Emergency Guidance
          </h2>
          <p className={`text-sm mb-6 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            {offlineGuidance[incident?.category as keyof typeof offlineGuidance] || offlineGuidance.other}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleShare}
              className={`${isLight ? 'btn-light-primary' : 'btn-night-primary'} px-5 py-3 text-sm font-bold flex items-center gap-2`}
            >
              <Share2 size={16} /> Share via Device
            </button>

            <button
              onClick={handleCopyLink}
              className={`px-5 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border ${
                isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
            >
              {copiedLink ? <Check size={16} className={isLight ? 'text-emerald-600' : 'text-emerald-400'} /> : <Copy size={16} />}
              {copiedLink ? 'Link Copied!' : 'Copy Link'}
            </button>

            <button
              onClick={handleCopySummary}
              className={`px-5 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border ${
                isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
            >
              {copiedText ? <Check size={16} className={isLight ? 'text-emerald-600' : 'text-emerald-400'} /> : <Copy size={16} />}
              {copiedText ? 'Summary Copied!' : 'Copy Summary'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}