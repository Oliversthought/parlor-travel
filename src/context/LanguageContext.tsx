import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type TranslationDictionary } from '../data/translations';
import type { Language, LocalizedText } from '../data/types';

const STORAGE_KEY = 'parlor-travel-lang';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationDictionary;
  pick: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'zh';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh' || saved === 'en') {
      return saved;
    }
  } catch {
    // Fallback safely if localStorage is unavailable
  }
  return 'zh';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const setLang = (next: Language) => setLangState(next);
    const toggleLang = () => setLangState((prev) => (prev === 'zh' ? 'en' : 'zh'));
    const pick = (text: LocalizedText) => text[lang];
    return {
      lang,
      setLang,
      toggleLang,
      t: translations[lang],
      pick,
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
