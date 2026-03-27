import React, { createContext, useContext, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type Language = 'en' | 'ar';
export interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageContextType>({ language: 'en', toggleLanguage: () => {} });

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    // Refresh ScrollTrigger on layout shifts caused by RTL
    setTimeout(() => ScrollTrigger.refresh(), 100);
  }, [language]);

  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'ar' : 'en');

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const LanguageToggle: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-6 start-6 z-[10000] font-sans text-[10px] tracking-[0.3em] text-marble/70 backdrop-blur-md bg-black/40 border border-white/10 px-4 py-2 uppercase hover:text-white hover:border-white/40 transition-colors interactive"
    >
      [ {language === 'en' ? 'EN / AR' : 'AR / EN'} ]
    </button>
  );
};
