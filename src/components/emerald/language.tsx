import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, readLanguage, hasLanguagePreference, type Language } from './content';
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void; intro: boolean; enter: () => void }>({ language: 'en', setLanguage: () => {}, intro: false, enter: () => {} });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>('en');
  const [intro, setIntro] = useState(false);
  useEffect(() => { updateLanguage(readLanguage(document.cookie)); setIntro(!hasLanguagePreference(document.cookie)); }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function persist(value: Language) { document.cookie = `emerald_language=${value}; Path=/; Max-Age=31536000; SameSite=Lax`; }
  function setLanguage(value: Language) { updateLanguage(value); persist(value); }
  return <LanguageContext.Provider value={{ language, setLanguage, intro, enter: () => { persist(language); setIntro(false); } }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { const context = useContext(LanguageContext); return { ...context, t: content[context.language] }; }
