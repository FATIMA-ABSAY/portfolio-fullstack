/**
 * useTranslation Hook
 *
 * Custom hook to access the language context from any component.
 * Must be used within a LanguageProvider ancestor.
 * Returns the current language, the setter, and the translation function.
 */

import { useContext } from 'react';
import { LanguageContext, type LanguageContextType } from '@/contexts/LanguageContext';

export function useTranslation(): LanguageContextType {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }

  return context;
}
