/**
 * Language Context
 *
 * Provides the currently selected language and translation lookup to the
 * application tree. Wraps the app in LanguageProvider so every component can
 * access the active language through the useTranslation hook.
 * Persists the language preference in localStorage and syncs the document
 * HTML lang attribute with the selected language.
 */

import { createContext, useState, useEffect, type ReactNode } from 'react';
import { en, type TranslationKey, type Translations } from '@/locales/en';
import { fr } from '@/locales/fr';
import { es } from '@/locales/es';

/** Languages supported by the portfolio. */
export const SUPPORTED_LANGUAGES = ['en', 'fr', 'es'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

/** All translation dictionaries keyed by supported language. */
const translations: Record<SupportedLanguage, Translations> = {
  en,
  fr,
  es,
};

/** localStorage key used to persist the selected language. */
const STORAGE_KEY = 'portfolio_language';

export interface LanguageContextType {
  /** Currently selected language. */
  language: SupportedLanguage;
  /** Updates the selected language and persists it. */
  setLanguage: (language: SupportedLanguage) => void;
  /** Returns the translated string for a given key, with English fallback. */
  t: (key: TranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
}

/** Type guard to validate a stored or provided language value. */
const isSupportedLanguage = (value: string | null): value is SupportedLanguage =>
  value === 'en' || value === 'fr' || value === 'es';

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    const storedLanguage = localStorage.getItem(STORAGE_KEY);
    return isSupportedLanguage(storedLanguage) ? storedLanguage : 'en';
  });

  /** Keep the HTML lang attribute in sync with the selected language. */
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: SupportedLanguage) => {
    setLanguageState(nextLanguage);
    localStorage.setItem(STORAGE_KEY, nextLanguage);
  };

  const t = (key: TranslationKey): string => translations[language][key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
