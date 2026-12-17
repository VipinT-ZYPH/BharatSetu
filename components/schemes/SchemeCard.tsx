import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { LanguageCode, Scheme } from '@/lib/api/types';
import {
  localizeCategory,
  localizeGovernmentLevel,
  localizeOrganization,
  localizeState,
  SCHEME_UI_COPY,
} from '@/lib/i18n/schemeLocalization';
import { cn } from '@/lib/utils';

interface SchemeCardProps {
  scheme: Scheme;
  language?: LanguageCode;
  relevanceScore?: number;
  matchScore?: number;
  matchedCriteria?: string[];
  className?: string;
}

export default function SchemeCard({
  scheme,
  language = 'en',
  relevanceScore,
  matchScore,
  matchedCriteria,
  className,
}: SchemeCardProps) {
  const localized = language === 'en' ? undefined : scheme.translations?.[language];
  const copy = SCHEME_UI_COPY[language];
  const schemeHref =
    language === 'en'
      ? `/schemes/${scheme.slug}`
      : `/schemes/${scheme.slug}?lang=${language}`;
  const displayTitle =
    language === 'en' ? scheme.title : localized?.title?.trim() || copy.unavailable;
  const displayDescription =
    language === 'en'
      ? scheme.shortDescription
      : localized?.shortDescription?.trim() || copy.contentUnavailable;
  const displayBenefit =
    language === 'en'
      ? scheme.benefitHeadline
      : localized?.benefitHeadline?.trim() || copy.contentUnavailable;
  const showTranslationNotice =
    language !== 'en' &&
    (localized?.verificationStatus !== 'verified' ||
      !localized?.title?.trim() ||
      !localized?.shortDescription?.trim() ||
      !localized?.benefitHeadline?.trim());

  return (
    <article
      lang={language}
      className={cn(
        'group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#0B1F3B]/40',
        className
      )}
    >
      <div>
        {/* Unboxed metadata row with typographic separators (Zero-Pill Discipline) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <p className="truncate">
            <span className="font-medium text-[#0B1F3B]">
              {localizeCategory(scheme.category, language)}
            </span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{localizeState(scheme.applicableState, language)}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{localizeGovernmentLevel(scheme.governmentLevel, language)}</span>
          </p>

          {typeof relevanceScore === 'number' && (
            <span className="font-mono text-xs font-medium text-[#157A42] tabular-nums whitespace-nowrap shrink-0">
              {copy.relevance} {(relevanceScore * 100).toFixed(0)}%
            </span>
          )}

          {typeof matchScore === 'number' && (
            <span className="font-mono text-xs font-medium text-[#157A42] tabular-nums whitespace-nowrap shrink-0">
              {copy.match} {matchScore}%
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          lang={language}
          className="mt-3 font-display text-lg font-semibold leading-snug text-[#0B1F3B]"
        >
          <Link
            href={schemeHref}
            className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
          >
            {displayTitle}
          </Link>
        </h3>

        <p lang={language} className="mt-1.5 text-xs text-slate-500">
          {localizeOrganization(scheme.department, language)}
        </p>

        {/* Description */}
        <p
          lang={language}
          className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3"
        >
          {displayDescription}
        </p>

        {showTranslationNotice && (
          <p lang={language} className="mt-2 text-xs text-amber-700">
            {copy.translationNotice}
          </p>
        )}

        {/* Matched criteria if rendered from Eligibility Checker */}
        {matchedCriteria && matchedCriteria.length > 0 && (
          language === 'en' ? (
            <ul className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
              {matchedCriteria.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#157A42] font-semibold" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p lang={language} className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
              {copy.contentUnavailable}
            </p>
          )
        )}
      </div>

      {/* Footer / Benefit & Action */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <p className="text-xs font-medium text-slate-700 max-w-[260px] truncate" title={displayBenefit}>
          {displayBenefit}
        </p>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.officialWebsiteLabel.replace('{scheme}', displayTitle)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.portal}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <Link
            href={schemeHref}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0B1F3B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
          >
            <span>{copy.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
