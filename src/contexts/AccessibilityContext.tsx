import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';

interface AccessibilityContextType {
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

function getInitialHighContrast(): boolean {
  try {
    return localStorage.getItem('emerginav_high_contrast') === 'true';
  } catch {
    return false;
  }
}

function getInitialThemeMode(): ThemeMode {
  try {
    const saved = localStorage.getItem('emerginav_theme_mode');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // fallback
  }
  return 'light'; // Default to Day Mode / White Theme UI as requested
}

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [highContrast, setHighContrastState] = useState(getInitialHighContrast);
  const [themeMode, setThemeModeState] = useState<ThemeMode>(getInitialThemeMode);

  const setHighContrast = useCallback((val: boolean) => {
    setHighContrastState(val);
    try {
      localStorage.setItem('emerginav_high_contrast', String(val));
    } catch {
      // silently fail
    }
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    try {
      localStorage.setItem('emerginav_theme_mode', mode);
    } catch {
      // silently fail
    }
  }, []);

  const toggleThemeMode = useCallback(() => {
    setThemeModeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('emerginav_theme_mode', next);
      } catch {
        // silently fail
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode]);

  return (
    <AccessibilityContext.Provider value={{ highContrast, setHighContrast, themeMode, setThemeMode, toggleThemeMode }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
