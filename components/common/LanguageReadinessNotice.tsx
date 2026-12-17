import { LanguageCode } from '@/lib/api/types';
import { SUPPORTED_LANGUAGES } from '@/lib/i18n/translations';

interface LanguageReadinessNoticeProps {
  language: LanguageCode;
}

export default function LanguageReadinessNotice({
  language,
}: LanguageReadinessNoticeProps) {
  const option = SUPPORTED_LANGUAGES.find((item) => item.code === language);
  if (!option || option.uiTranslationAvailable) return null;

  return (
    <p
      role="status"
      lang="en"
      className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
    >
      Interface translations for {option.name} are pending human review; filter labels remain in English and unverified scheme details are hidden. Search text is sent unchanged to BharatGen Param 2.
    </p>
  );
}
