import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import type { Incident } from '../types';
import * as incidentApi from '../api/incident.api';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Clock } from 'lucide-react';

const History = () => {
  const navigate = useNavigate();
  const { themeMode } = useAccessibility();
  const isLight = themeMode === 'light';

  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        setLoading(true);
        const data = await incidentApi.getUserIncidents();
        setIncidents(data);
      } catch (err: any) {
        console.error('Failed to fetch incidents', err);
        setError('Failed to load incident history. Please check your login session.');
      } finally {
        setLoading(false);
      }
    };
    fetchIncidents();
  }, []);

  return (
    <div className={`min-h-screen font-outfit pb-16 ${isLight ? 'white-bg text-slate-900' : 'night-bg text-white'}`}>
      <Navbar />
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        <h1 className={`text-3xl font-extrabold mb-6 flex items-center gap-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>
          <Clock size={28} className={isLight ? 'text-blue-600' : 'text-cyan-400'} /> Emergency Incident History
        </h1>

        {loading ? (
          <div className={`p-12 text-center font-mono-tech text-sm animate-pulse ${
            isLight ? 'glass-card-white text-blue-600' : 'glass-card-night text-cyan-400'
          }`}>
            LOADING EMERGENCY INCIDENT HISTORY...
          </div>
        ) : error ? (
          <div className={`p-6 border text-sm font-medium mb-4 ${
            isLight ? 'glass-card-white border-red-200 text-red-600' : 'glass-card-night border-red-500/40 text-rose-400'
          }`}>
            ❌ {error}
          </div>
        ) : incidents.length === 0 ? (
          <div className={`p-12 text-center font-medium ${
            isLight ? 'glass-card-white text-slate-500' : 'glass-card-night text-slate-400'
          }`}>
            No emergency reports logged in your history.
          </div>
        ) : (
          <div className="space-y-4">
            {incidents.map((incident) => (
              <div
                key={incident._id}
                onClick={() => navigate(`/incident/${incident.trackingNumber}`)}
                className={`${
                  isLight ? 'glass-card-interactive-white' : 'glass-card-interactive-night'
                } p-6 cursor-pointer group`}
              >
                <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono-tech border ${
                      isLight ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                    }`}>
                      {incident.category.replace('_', ' ')}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono-tech border ${
                      isLight ? 'bg-red-50 text-red-700 border-red-200' : 'bg-red-950/80 text-rose-300 border-red-500/40'
                    }`}>
                      {incident.urgencyScore}
                    </span>
                  </div>
                  <span className={`text-xs font-mono-tech flex items-center gap-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    <Clock size={14} />
                    {new Date(incident.createdAt!).toLocaleString()}
                  </span>
                </div>

                <p className={`text-base font-medium line-clamp-2 my-2 ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                  &quot;{incident.rawDescription}&quot;
                </p>

                <div className={`mt-4 flex justify-between items-center text-xs pt-3 border-t font-mono-tech ${
                  isLight ? 'border-slate-100 text-slate-500' : 'border-slate-800 text-slate-400'
                }`}>
                  <span>Tracking ID: <span className={`font-bold ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>{incident.trackingNumber}</span></span>
                  <span className={`flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform ${
                    isLight ? 'text-blue-600' : 'text-cyan-400'
                  }`}>
                    View Dispatch Record →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
