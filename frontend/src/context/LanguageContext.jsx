import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { LANGUAGES, translations } from '../i18n/translations';

const LanguageContext = createContext();

const getNestedValue = (obj, path) => {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_lang');
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    }
    return 'EN';
  });

  useEffect(() => {
    const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
    document.documentElement.lang = current.langAttr;
    localStorage.setItem('portfolio_lang', current.code);
  }, [language]);

  const t = useCallback(
    (key, fallback) => {
      const currentDict = translations[language] || translations.EN;
      const value = getNestedValue(currentDict, key);
      if (value !== undefined) return value;
      const enValue = getNestedValue(translations.EN, key);
      return enValue !== undefined ? enValue : fallback ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
