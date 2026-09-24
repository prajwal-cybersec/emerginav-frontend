const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const langSelectorContent = `import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { languages, LanguageCode } from '../i18n/languages';

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as LanguageCode)}
      className="bg-gray-800 text-white rounded p-2 text-sm border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
      aria-label="Select Language"
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.nativeName}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
`;

fs.writeFileSync(path.join(srcDir, 'components', 'LanguageSelector.tsx'), langSelectorContent);

const navbarContent = `import React from 'react';
import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const { highContrast, setHighContrast } = useAccessibility();
  const { t } = useLanguage();

  return (
    <nav className="bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-red-500 flex items-center gap-2">
              <span className="material-icons text-3xl">emergency</span>
              EmerginAV
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <button
              onClick={() => setHighContrast(!highContrast)}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors"
              aria-label="Toggle High Contrast"
              title="Toggle High Contrast"
            >
              <span className="material-icons">{highContrast ? 'contrast' : 'brightness_6'}</span>
            </button>
            <Link to="/history" className="text-white hover:text-red-500 transition-colors">
              {t('history')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
`;

fs.writeFileSync(path.join(srcDir, 'components', 'Navbar.tsx'), navbarContent);

const offlineDataContent = `export const offlineGuidance = {
  medical: "Apply pressure to bleeding. Do not move injured person unless in danger. Perform CPR if no pulse.",
  fire: "Stay low to the ground. Check doors for heat before opening. Use stairs, not elevators.",
  police: "Stay calm. Do not confront the attacker. Hide and remain quiet.",
  natural_disaster: "Take cover under sturdy furniture. Stay away from windows.",
  traffic: "Move to safe area. Set up warning triangles. Do not leave the scene.",
  other: "Stay calm. Find a safe place. Wait for emergency services."
};
`;

fs.mkdirSync(path.join(srcDir, 'data'), { recursive: true });
fs.writeFileSync(path.join(srcDir, 'data', 'offlineData.ts'), offlineDataContent);

const historyPageContent = `import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { Incident } from '../types';
import * as incidentApi from '../api/incident.api';

const History = () => {
  const { t } = useLanguage();
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const data = await incidentApi.getIncidents();
        setIncidents(data);
      } catch (err) {
        console.error('Failed to fetch incidents', err);
      }
    };
    fetchIncidents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-red-500">{t('history')}</h1>
        {incidents.length === 0 ? (
          <p className="text-gray-400">No past incidents found.</p>
        ) : (
          <div className="space-y-4">
            {incidents.map((incident) => (
              <div key={incident._id} className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                    {incident.category.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {new Date(incident.createdAt!).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-200 mt-2">{incident.description}</p>
                <div className="mt-4 flex gap-4 text-sm text-gray-400">
                  <span>Priority: {incident.priority}</span>
                  <span>Status: {incident.status}</span>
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
`;

fs.writeFileSync(path.join(srcDir, 'pages', 'History.tsx'), historyPageContent);
