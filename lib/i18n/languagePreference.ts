import { useSyncExternalStore } from 'react';
import { isLanguageCode, LanguageCode } from '@/lib/api/types';

const LANGUAGE_PREFERENCE_KEY = 'bharatsetu.language';
const LANGUAGE_PREFERENCE_EVENT = 'bharatsetu-language-change';

function getLanguageSnapshot(): LanguageCode {
  if (typeof window === 'undefined') return 'en';

  const savedLanguage = window.localStorage.getItem(LANGUAGE_PREFERENCE_KEY);
  return isLanguageCode(savedLanguage) ? savedLanguage : 'en';
}

function subscribeToLanguagePreference(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  window.addEventListener('storage', listener);
  window.addEventListener(LANGUAGE_PREFERENCE_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(LANGUAGE_PREFERENCE_EVENT, listener);
  };
}

export function savePreferredLanguage(language: LanguageCode): void {
  if (typeof window === 'undefined') return;

  window.localStorage.setItem(LANGUAGE_PREFERENCE_KEY, language);
  window.dispatchEvent(new Event(LANGUAGE_PREFERENCE_EVENT));
}

export function useLanguagePreference(): readonly [
  LanguageCode,
  (language: LanguageCode) => void,
] {
  const language = useSyncExternalStore(
    subscribeToLanguagePreference,
    getLanguageSnapshot,
    (): LanguageCode => 'en'
  );
  return [language, savePreferredLanguage];
}
