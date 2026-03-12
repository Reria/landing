import { createContext, useContext, useState, useCallback } from 'react';
import { contentRu, contentEn, type ContentSchema } from '../content/index';

export type Lang = 'ru' | 'en';

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  content: ContentSchema;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const contentMap: Record<Lang, ContentSchema> = { ru: contentRu, en: contentEn };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('ru');

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ru' ? 'en' : 'ru'));
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, content: contentMap[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useContent(): ContentSchema {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useContent must be used within LanguageProvider');
  return ctx.content;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return { lang: ctx.lang, toggleLang: ctx.toggleLang };
}
