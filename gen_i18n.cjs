const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const translations = {
  en: {
    emergencySOS: 'Emergency SOS',
    reportIncident: 'Report Incident',
    login: 'Login',
    history: 'History',
    shareGuidance: 'Share Guidance',
    voicePrompt: 'Hold to Speak',
    submitting: 'Submitting...',
    success: 'Success',
    language: 'Language',
    offlineMode: 'Offline Mode Active'
  },
  hi: {
    emergencySOS: 'आपातकालीन SOS',
    reportIncident: 'घटना की रिपोर्ट करें',
    login: 'लॉग इन करें',
    history: 'इतिहास',
    shareGuidance: 'मार्गदर्शन साझा करें',
    voicePrompt: 'बोलने के लिए दबाए रखें',
    submitting: 'सबमिट हो रहा है...',
    success: 'सफलता',
    language: 'भाषा',
    offlineMode: 'ऑफ़लाइन मोड सक्रिय'
  },
  ta: {
    emergencySOS: 'அவசர SOS',
    reportIncident: 'சம்பவத்தை புகாரளி',
    login: 'உள்நுழை',
    history: 'வரலாறு',
    shareGuidance: 'வழிகாட்டுதலைப் பகிரவும்',
    voicePrompt: 'பேசுவதற்கு அழுத்திப் பிடிக்கவும்',
    submitting: 'சமர்ப்பிக்கப்படுகிறது...',
    success: 'வெற்றி',
    language: 'மொழி',
    offlineMode: 'ஆஃப்லைன் பயன்முறை செயலில் உள்ளது'
  },
  te: {
    emergencySOS: 'అత్యవసర SOS',
    reportIncident: 'సంఘటనను నివేదించండి',
    login: 'లాగిన్',
    history: 'చరిత్ర',
    shareGuidance: 'మార్గదర్శకత్వాన్ని పంచుకోండి',
    voicePrompt: 'మాట్లాడటానికి పట్టుకోండి',
    submitting: 'సమర్పిస్తోంది...',
    success: 'విజయం',
    language: 'భాష',
    offlineMode: 'ఆఫ్‌లైన్ మోడ్ సక్రియంగా ఉంది'
  },
  bn: {
    emergencySOS: 'জরুরী SOS',
    reportIncident: 'ঘটনা রিপোর্ট করুন',
    login: 'লগইন',
    history: 'ইতিহাস',
    shareGuidance: 'নির্দেশনা শেয়ার করুন',
    voicePrompt: 'কথা বলতে ধরে রাখুন',
    submitting: 'জমা দেওয়া হচ্ছে...',
    success: 'সফলতা',
    language: 'ভাষা',
    offlineMode: 'অফলাইন মোড সক্রিয়'
  },
  mr: {
    emergencySOS: 'आणीबाणी SOS',
    reportIncident: 'घटनेचा अहवाल द्या',
    login: 'लॉगिन',
    history: 'इतिहास',
    shareGuidance: 'मार्गदर्शन शेअर करा',
    voicePrompt: 'बोलण्यासाठी धरून ठेवा',
    submitting: 'सबमिट करत आहे...',
    success: 'यश',
    language: 'भाषा',
    offlineMode: 'ऑफलाइन मोड सक्रिय'
  },
  kn: {
    emergencySOS: 'ತುರ್ತು SOS',
    reportIncident: 'ಘಟನೆಯನ್ನು ವರದಿ ಮಾಡಿ',
    login: 'ಲಾಗಿನ್',
    history: 'ಇತಿಹಾಸ',
    shareGuidance: 'ಮಾರ್ಗದರ್ಶನ ಹಂಚಿಕೊಳ್ಳಿ',
    voicePrompt: 'ಮಾತನಾಡಲು ಹಿಡಿದುಕೊಳ್ಳಿ',
    submitting: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    success: 'ಯಶಸ್ಸು',
    language: 'ಭಾಷೆ',
    offlineMode: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ'
  },
  ml: {
    emergencySOS: 'അടിയന്തര SOS',
    reportIncident: 'സംഭവം റിപ്പോർട്ട് ചെയ്യുക',
    login: 'ലോഗിൻ',
    history: 'ചരിത്രം',
    shareGuidance: 'മാർഗ്ഗനിർദ്ദേശം പങ്കിടുക',
    voicePrompt: 'സംസാരിക്കാൻ പിടിക്കുക',
    submitting: 'സമർപ്പിക്കുന്നു...',
    success: 'വിജയം',
    language: 'ഭാഷ',
    offlineMode: 'ഓഫ്‌ലൈൻ മോഡ് സജീവമാണ്'
  },
  gu: {
    emergencySOS: 'ઇમરજન્સી SOS',
    reportIncident: 'ઘટનાની જાણ કરો',
    login: 'લૉગિન',
    history: 'ઇતિહાસ',
    shareGuidance: 'માર્ગદર્શન શેર કરો',
    voicePrompt: 'બોલવા માટે પકડી રાખો',
    submitting: 'સબમિટ કરી રહ્યા છીએ...',
    success: 'સફળતા',
    language: 'ભાષા',
    offlineMode: 'ઑફલાઇન મોડ સક્રિય'
  },
  pa: {
    emergencySOS: 'ਐਮਰਜੈਂਸੀ SOS',
    reportIncident: 'ਘਟਨਾ ਦੀ ਰਿਪੋਰਟ ਕਰੋ',
    login: 'ਲਾਗਿਨ',
    history: 'ਇਤਿਹਾਸ',
    shareGuidance: 'ਮਾਰਗਦਰਸ਼ਨ ਸਾਂਝਾ ਕਰੋ',
    voicePrompt: 'ਬੋਲਣ ਲਈ ਫੜੀ ਰੱਖੋ',
    submitting: 'ਜਮ੍ਹਾਂ ਕਰ ਰਿਹਾ ਹੈ...',
    success: 'ਸਫਲਤਾ',
    language: 'ਭਾਸ਼ਾ',
    offlineMode: 'ਆਫ਼ਲਾਈਨ ਮੋਡ ਸਰਗਰਮ ਹੈ'
  }
};

const translationsContent = `export const translations = ${JSON.stringify(translations, null, 2)};\n`;
fs.writeFileSync(path.join(srcDir, 'i18n', 'translations.ts'), translationsContent);

const langContextContent = `import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LanguageCode } from '../i18n/languages';
import { translations } from '../i18n/translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: keyof typeof translations['en']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<LanguageCode>('en');

  const t = (key: keyof typeof translations['en']): string => {
    return translations[language][key] || translations['en'][key];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
`;
fs.mkdirSync(path.join(srcDir, 'contexts'), { recursive: true });
fs.writeFileSync(path.join(srcDir, 'contexts', 'LanguageContext.tsx'), langContextContent);

const accessContextContent = `import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface AccessibilityContextType {
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [highContrast]);

  return (
    <AccessibilityContext.Provider value={{ highContrast, setHighContrast }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within a AccessibilityProvider');
  }
  return context;
};
`;
fs.writeFileSync(path.join(srcDir, 'contexts', 'AccessibilityContext.tsx'), accessContextContent);
