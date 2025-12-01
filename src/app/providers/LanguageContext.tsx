import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, ResumeData } from '../../domain/resume';
import { getInitialLanguage, setLanguage } from '../../utils/i18n';
import { getResume } from '../../data';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  resumeData: ResumeData;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [resumeData, setResumeData] = useState<ResumeData>(getResume(language));

  useEffect(() => {
    setResumeData(getResume(language));
    setLanguage(language);
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState(prev => prev === 'en' ? 'et' : 'en');
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        resumeData,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}


