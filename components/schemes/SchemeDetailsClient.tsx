'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  Landmark,
  ListChecks,
  MapPin,
} from 'lucide-react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import { LanguageCode, Scheme, SimilarSchemeItem } from '@/lib/api/types';
import { SUPPORTED_LANGUAGES } from '@/lib/i18n/translations';
import SchemeCard from '@/components/schemes/SchemeCard';
import ApiErrorState from '@/components/common/ApiErrorState';
import { cn } from '@/lib/utils';

interface SchemeDetailsClientProps {
  scheme: Scheme | null;
  initialSimilarSchemes?: SimilarSchemeItem[];
  initialError?: string | null;
}

export default function SchemeDetailsClient({
  scheme,
  initialSimilarSchemes = [],
  initialError = null,
}: SchemeDetailsClientProps) {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [similarSchemes, setSimilarSchemes] = useState<SimilarSchemeItem[]>(initialSimilarSchemes);
  const [similarLoading, setSimilarLoading] = useState(false);
  const [similarError, setSimilarError] = useState<string | null>(null);
  const [similarRetryTick, setSimilarRetryTick] = useState(0);

  useEffect(() => {
    if (!scheme || (initialSimilarSchemes.length > 0 && similarRetryTick === 0)) {
      return;
    }

    let cancelled = false;
    async function fetchSimilar() {
      if (!scheme) return;
      setSimilarLoading(true);
      setSimilarError(null);
      try {
        const res = await bharatsetuApi.getSimilarSchemes(scheme.id, 3);
        if (!cancelled) {
          setSimilarSchemes(res.similarSchemes);
        }
      } catch (err) {
        if (!cancelled) {
          setSimilarError(
            normalizeApiError(err, 'Unable to load similar schemes.').message
          );
        }
      } finally {
        if (!cancelled) {
          setSimilarLoading(false);
        }
      }
    }

    fetchSimilar();
    return () => {
      cancelled = true;
    };
  }, [scheme, initialSimilarSchemes.length, similarRetryTick]);

  if (initialError || !scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/search"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1F3B] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Scheme Search</span>
        </Link>
        <ApiErrorState
          title="Scheme details unavailable"
          message={initialError || 'The requested government scheme could not be loaded.'}
        />
      </div>
    );
  }

  const localized = scheme.translations?.[language];
  const displayTitle =
    language !== 'en' && localized?.title ? localized.title : scheme.title;
  const displayShortDescription =
    language !== 'en' && localized?.shortDescription
      ? localized.shortDescription
      : scheme.shortDescription;
  const displayFullDescription =
    language !== 'en' && localized?.fullDescription
      ? localized.fullDescription
      : scheme.fullDescription;
  const displayBenefitHeadline =
    language !== 'en' && localized?.benefitHeadline
      ? localized.benefitHeadline
      : scheme.benefitHeadline;
  const displayBenefits =
    language !== 'en' && localized?.benefits ? localized.benefits : scheme.benefits;
  const displayEligibility =
    language !== 'en' && localized?.eligibilityCriteria
      ? localized.eligibilityCriteria
      : scheme.eligibilityCriteria;
  const displayDocuments =
    language !== 'en' && localized?.requiredDocuments
      ? localized.requiredDocuments
      : scheme.requiredDocuments;
  const displayApplicationProcedure =
    language !== 'en' && localized?.applicationProcedure
      ? localized.applicationProcedure
      : scheme.applicationProcedure;
  const showTranslationNotice =
    language !== 'en' && localized?.verificationStatus !== 'verified';

  return (
    <div className="bg-slate-50/50 pb-16">
      {/* Top Institutional Header */}
      <section className="border-b border-slate-200 bg-[#0B1F3B] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Scheme Search</span>
            </Link>

            <div
              role="group"
              aria-label="Preview summary language"
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 p-1"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={cn(
                    'rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
                    language === lang.code
                      ? 'bg-white text-[#0B1F3B]'
                      : 'text-slate-200 hover:bg-white/10'
                  )}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          </div>

          {/* Unboxed Metadata Line */}
          <p className="mt-6 text-xs font-medium text-slate-300">
            <span>{scheme.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{scheme.ministry}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{scheme.applicableState}</span>
          </p>

          <h1
            lang={language}
            className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
          >
            {displayTitle}
          </h1>

          {language !== 'en' && (
            <p lang="en" className="mt-1.5 text-sm font-medium text-slate-300">
              {scheme.title}
            </p>
          )}

          <p
            lang={language}
            className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200"
          >
            {displayShortDescription}
          </p>
          {showTranslationNotice && (
            <p className="mt-2 text-xs text-amber-200">
              This translation is unverified. Missing details are shown in English.
            </p>
          )}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 Columns: Structured Scheme Documentation */}
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                Scheme Overview
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                {displayFullDescription}
              </p>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#157A42]" />
                <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                  Benefits Provided
                </h2>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#157A42]">
                {displayBenefitHeadline}
              </p>
              <ul className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                {displayBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#157A42] shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ListChecks className="h-5 w-5 text-[#0B1F3B]" />
                <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                  Eligibility Criteria
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {displayEligibility.map((criterion) => (
                  <li key={criterion} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#0B1F3B] shrink-0" />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-[#0B1F3B]" />
                <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                  Required Documents
                </h2>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {displayDocuments.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-700"
                  >
                    <FileText className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                Application Procedure
              </h2>
              <ol className="mt-5 space-y-4">
                {displayApplicationProcedure.map((step, idx) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B1F3B] font-mono text-xs font-semibold text-white shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-slate-700">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right 4 Columns: Official Portal & Institutional Metadata */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-base font-bold text-[#0B1F3B]">
                Official Portal & Verification
              </h2>

              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                <div className="py-3">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Landmark className="h-3.5 w-3.5" />
                    <span>Implementing Department</span>
                  </dt>
                  <dd className="mt-1 font-medium text-slate-900">{scheme.department}</dd>
                </div>

                <div className="py-3">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Applicable Jurisdiction</span>
                  </dt>
                  <dd className="mt-1 font-medium text-slate-900">
                    {scheme.applicableState} ({scheme.governmentLevel})
                  </dd>
                </div>

                <div className="py-3">
                  <dt className="text-xs font-medium text-slate-500">Benefit Classification</dt>
                  <dd className="mt-1 font-medium text-slate-900">{scheme.benefitType}</dd>
                </div>

                <div className="py-3">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <CalendarCheck className="h-3.5 w-3.5 text-[#157A42]" />
                    <span>Last Verified Date</span>
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-[#157A42] tabular-nums">
                    {scheme.lastVerifiedDate}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D96B27] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C25A1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
                >
                  <span>Visit Official Government Website</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <Link
                  href="/eligibility"
                  className="flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F3B] transition-colors hover:bg-slate-50"
                >
                  Check Your Eligibility Profile
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Semantically Similar Schemes (GET /api/schemes/{id}/similar) */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
              Similar Government Schemes
            </h2>
            <p className="text-xs text-slate-500">
              Ranked with BharatGen Param 2 embeddings and pgvector cosine similarity.
            </p>
          </div>

          {similarLoading && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((s) => (
                <div key={s} className="h-56 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
              ))}
            </div>
          )}

          {!similarLoading && similarError && (
            <div className="mt-6">
              <ApiErrorState
                title="Unable to load similar schemes"
                message={similarError}
                onRetry={() => setSimilarRetryTick((t) => t + 1)}
              />
            </div>
          )}

          {!similarLoading && !similarError && similarSchemes.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {similarSchemes.map((item) => (
                <SchemeCard
                  key={item.scheme.id}
                  scheme={item.scheme}
                  language={language}
                  relevanceScore={item.similarityScore}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
