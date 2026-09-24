import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { LanguageCode } from '../i18n/languages';
import { translations } from '../i18n/translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getInitialLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem('emerginav_language');
    if (stored && stored in translations) {
      return stored as LanguageCode;
    }
  } catch {
    // localStorage may be unavailable
  }
  return 'en';
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('emerginav_language', lang);
    } catch {
      // silently fail if localStorage is unavailable
    }
  }, []);

  const t = useCallback((key: string): string => {
    const langTranslations = translations[language] as Record<string, string> | undefined;
    if (langTranslations && key in langTranslations) {
      return langTranslations[key];
    }
    const en = translations['en'] as Record<string, string>;
    return en[key] || key;
  }, [language]);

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
