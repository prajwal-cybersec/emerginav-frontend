const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

// 8. Update src/types/index.ts
let typesPath = path.join(srcDir, 'types', 'index.ts');
if (fs.existsSync(typesPath)) {
  let types = fs.readFileSync(typesPath, 'utf8');
  if (!types.includes('language?:')) {
    types = types.replace(/category:\s*string;/, "category: 'medical' | 'fire' | 'police' | 'natural_disaster' | 'traffic' | 'other' | 'earthquake' | 'flood' | 'hurricane' | 'tornado' | 'active_shooter' | 'robbery' | 'assault' | 'heart_attack' | 'stroke' | 'choking';");
    types = types.replace(/status\?:/, 'language?: string;\n  status?:');
    fs.writeFileSync(typesPath, types);
  }
}

// 9. Update src/api/incident.api.ts
let apiPath = path.join(srcDir, 'api', 'incident.api.ts');
if (fs.existsSync(apiPath)) {
  let api = fs.readFileSync(apiPath, 'utf8');
  if (!api.includes('export const createIncident = async (data: Partial<Incident>)')) {
     api = api.replace(/export const createIncident = async \(data: Partial<Incident>\) => {/, 
     'export const createIncident = async (data: Partial<Incident> & { language?: string }) => {');
     fs.writeFileSync(apiPath, api);
  }
}

// 10. Update src/main.tsx
let mainPath = path.join(srcDir, 'main.tsx');
if (fs.existsSync(mainPath)) {
  let main = fs.readFileSync(mainPath, 'utf8');
  if (!main.includes('LanguageProvider')) {
    main = `import { LanguageProvider } from './contexts/LanguageContext';\nimport { AccessibilityProvider } from './contexts/AccessibilityContext';\n` + main;
    main = main.replace(/<App \/>/g, `<AccessibilityProvider>\n      <LanguageProvider>\n        <App />\n      </LanguageProvider>\n    </AccessibilityProvider>`);
    
    main += `\nif ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      console.log('SW registered: ', registration);
    }).catch((registrationError) => {
      console.log('SW registration failed: ', registrationError);
    });
  });
}\n`;
    fs.writeFileSync(mainPath, main);
  }
}

// 11. Update src/App.tsx
let appPath = path.join(srcDir, 'App.tsx');
if (fs.existsSync(appPath)) {
  let app = fs.readFileSync(appPath, 'utf8');
  if (!app.includes('History')) {
    app = `import History from './pages/History';\n` + app;
    app = app.replace(/<\/Routes>/, `  <Route path="/history" element={<History />} />\n      </Routes>`);
    fs.writeFileSync(appPath, app);
  }
}

// 12. Update src/components/VoiceInput.tsx
let voiceInputPath = path.join(srcDir, 'components', 'VoiceInput.tsx');
if (fs.existsSync(voiceInputPath)) {
  let voiceInput = fs.readFileSync(voiceInputPath, 'utf8');
  if (!voiceInput.includes('useLanguage')) {
    voiceInput = `import { useLanguage } from '../contexts/LanguageContext';\n` + voiceInput;
    voiceInput = voiceInput.replace(/const VoiceInput: React.FC<VoiceInputProps> = \({ onTranscription }\) => {/, 
    `const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscription }) => {\n  const { language, t } = useLanguage();`);
    voiceInput = voiceInput.replace(/recognition\.lang = 'en-US';/g, `recognition.lang = language === 'en' ? 'en-US' : language;`);
    voiceInput = voiceInput.replace(/Hold to Speak/g, `{t('voicePrompt')}`);
    fs.writeFileSync(voiceInputPath, voiceInput);
  }
}

// 13. Update src/pages/Landing.tsx
let landingPath = path.join(srcDir, 'pages', 'Landing.tsx');
if (fs.existsSync(landingPath)) {
  let landing = fs.readFileSync(landingPath, 'utf8');
  if (!landing.includes('useLanguage')) {
    landing = `import Navbar from '../components/Navbar';\nimport { useLanguage } from '../contexts/LanguageContext';\n` + landing;
    landing = landing.replace(/const Landing = \(\) => {/, `const Landing = () => {\n  const { t, language } = useLanguage();\n  const isOffline = !navigator.onLine;\n`);
    
    landing = landing.replace(/<div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-4">/,
    `<div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-4">\n      <div className="absolute top-0 left-0 right-0"><Navbar /></div>\n      {isOffline && <div className="mt-20 bg-red-600 text-white px-4 py-2 rounded">{t('offlineMode')}</div>}\n`);
    
    landing = landing.replace(/<h1>EmerginAV<\/h1>/g, `<h1>{t('emergencySOS')}</h1>`);
    landing = landing.replace(/await createIncident\(incidentData\);/, `await createIncident({...incidentData, language});`);
    fs.writeFileSync(landingPath, landing);
  }
}

// 14. Update src/pages/IncidentDispatch.tsx
let dispatchPath = path.join(srcDir, 'pages', 'IncidentDispatch.tsx');
if (fs.existsSync(dispatchPath)) {
  let dispatch = fs.readFileSync(dispatchPath, 'utf8');
  if (!dispatch.includes('useLanguage')) {
    dispatch = `import Navbar from '../components/Navbar';\nimport { useLanguage } from '../contexts/LanguageContext';\nimport { offlineGuidance } from '../data/offlineData';\n` + dispatch;
    dispatch = dispatch.replace(/const IncidentDispatch = \(\) => {/, `const IncidentDispatch = () => {\n  const { t } = useLanguage();\n`);
    
    dispatch = dispatch.replace(/<div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">/,
    `<div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">\n      <Navbar />\n`);
    
    // Add share guidance
    dispatch = dispatch.replace(/<\/div>\s*<\/div>\s*<\/div>\s*$/m, 
    `\n        <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-2">{t('shareGuidance')}</h2>
          <p className="text-gray-300">{offlineGuidance[incident?.category as keyof typeof offlineGuidance] || offlineGuidance.other}</p>
        </div>\n      </div>\n    </div>\n  </div>`);
    
    fs.writeFileSync(dispatchPath, dispatch);
  }
}

// 15. Update src/pages/Login.tsx
let loginPath = path.join(srcDir, 'pages', 'Login.tsx');
if (fs.existsSync(loginPath)) {
  let login = fs.readFileSync(loginPath, 'utf8');
  if (!login.includes('useLanguage')) {
    login = `import LanguageSelector from '../components/LanguageSelector';\nimport { useLanguage } from '../contexts/LanguageContext';\n` + login;
    login = login.replace(/const Login = \(\) => {/, `const Login = () => {\n  const { t } = useLanguage();\n`);
    login = login.replace(/<div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">/,
    `<div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">\n      <div className="absolute top-4 right-4"><LanguageSelector /></div>\n`);
    login = login.replace(/>Login</, `>{t('login')}<`);
    fs.writeFileSync(loginPath, login);
  }
}

// 16. Update src/pages/AuthSuccess.tsx
let authPath = path.join(srcDir, 'pages', 'AuthSuccess.tsx');
if (fs.existsSync(authPath)) {
  let auth = fs.readFileSync(authPath, 'utf8');
  if (!auth.includes('useLanguage')) {
    auth = `import { useLanguage } from '../contexts/LanguageContext';\n` + auth;
    auth = auth.replace(/const AuthSuccess = \(\) => {/, `const AuthSuccess = () => {\n  const { t } = useLanguage();\n`);
    auth = auth.replace(/>Successfully Authenticated!</, `>{t('success')}!<`);
    fs.writeFileSync(authPath, auth);
  }
}

console.log("Files updated successfully.");
