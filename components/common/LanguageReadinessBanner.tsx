'use client';

import { useEffect } from 'react';
import { useLanguagePreference } from '@/lib/i18n/languagePreference';
import { isUiTranslationAvailable } from '@/lib/i18n/translations';
import LanguageReadinessNotice from '@/components/common/LanguageReadinessNotice';

export default function LanguageReadinessBanner() {
  const [language] = useLanguagePreference();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  if (isUiTranslationAvailable(language)) return null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
      <LanguageReadinessNotice language={language} />
    </div>
  );
}
