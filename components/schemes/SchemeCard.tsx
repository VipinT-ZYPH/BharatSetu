import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { LanguageCode, Scheme } from '@/lib/api/types';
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
  const localized = scheme.translations?.[language] || scheme.translations?.en;
  const displayTitle =
    language !== 'en' && localized?.title ? localized.title : scheme.title;
  const displayDescription =
    language !== 'en' && localized?.shortDescription
      ? localized.shortDescription
      : scheme.shortDescription;
  const displayBenefit =
    language !== 'en' && localized?.benefitHeadline
      ? localized.benefitHeadline
      : scheme.benefitHeadline;
  const showEnglishTitle = language !== 'en' && displayTitle !== scheme.title;
  const showTranslationNotice =
    language !== 'en' && localized?.verificationStatus !== 'verified';

  return (
    <article
      className={cn(
        'group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#0B1F3B]/40',
        className
      )}
    >
      <div>
        {/* Unboxed metadata row with typographic separators (Zero-Pill Discipline) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <p className="truncate">
            <span className="font-medium text-[#0B1F3B]">{scheme.category}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{scheme.applicableState}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{scheme.governmentLevel}</span>
          </p>

          {typeof relevanceScore === 'number' && (
            <span className="font-mono text-xs font-medium text-[#157A42] tabular-nums whitespace-nowrap shrink-0">
              Relevance {(relevanceScore * 100).toFixed(0)}%
            </span>
          )}

          {typeof matchScore === 'number' && (
            <span className="font-mono text-xs font-medium text-[#157A42] tabular-nums whitespace-nowrap shrink-0">
              Match {matchScore}%
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          lang={showEnglishTitle ? language : 'en'}
          className="mt-3 font-display text-lg font-semibold leading-snug text-[#0B1F3B]"
        >
          <Link
            href={`/schemes/${scheme.slug}`}
            className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
          >
            {displayTitle}
          </Link>
        </h3>

        {showEnglishTitle && (
          <p lang="en" className="mt-1 text-xs font-medium text-slate-500">
            {scheme.title}
          </p>
        )}

        <p className="mt-1.5 text-xs text-slate-500">
          {scheme.department}
        </p>

        {/* Description */}
        <p
          lang={language !== 'en' && localized?.shortDescription ? language : 'en'}
          className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3"
        >
          {displayDescription}
        </p>

        {showTranslationNotice && (
          <p className="mt-2 text-xs text-amber-700">
            Translation not verified; some details may appear in English.
          </p>
        )}

        {/* Matched criteria if rendered from Eligibility Checker */}
        {matchedCriteria && matchedCriteria.length > 0 && (
          <ul className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
            {matchedCriteria.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#157A42] font-semibold" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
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
            aria-label={`Official website for ${scheme.title}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Portal</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <Link
            href={`/schemes/${scheme.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0B1F3B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
