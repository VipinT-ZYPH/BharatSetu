'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import {
  INDIAN_STATES,
  LanguageCode,
  SCHEME_CATEGORIES,
  Scheme,
  SchemeCategory,
  isLanguageCode,
} from '@/lib/api/types';
import {
  getUiCopy,
  isUiTranslationAvailable,
  SUPPORTED_LANGUAGES,
} from '@/lib/i18n/translations';
import {
  savePreferredLanguage,
  useLanguagePreference,
} from '@/lib/i18n/languagePreference';
import { localizeCategory, localizeState } from '@/lib/i18n/schemeLocalization';
import CategoryIcon from '@/components/schemes/CategoryIcon';
import SchemeCard from '@/components/schemes/SchemeCard';
import ApiErrorState from '@/components/common/ApiErrorState';
import { cn } from '@/lib/utils';

interface ExploreSchemesClientProps {
  initialSchemes: Scheme[];
  initialError?: string | null;
}

export default function ExploreSchemesClient({
  initialSchemes,
  initialError = null,
}: ExploreSchemesClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category') as SchemeCategory | null;
  const urlLanguage = searchParams.get('lang');

  const [schemes, setSchemes] = useState<Scheme[]>(initialSchemes);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(initialError);
  const [language] = useLanguagePreference();

  const [activeCategory, setActiveCategory] = useState<SchemeCategory | 'All'>(
    urlCategory && SCHEME_CATEGORIES.includes(urlCategory) ? urlCategory : 'All'
  );
  const [selectedState, setSelectedState] = useState<string>('All India');
  const [filterText, setFilterText] = useState('');
  const uiCopy = getUiCopy(language);
  const filterLanguage = isUiTranslationAvailable(language) ? language : 'en';

  useEffect(() => {
    if (isLanguageCode(urlLanguage)) savePreferredLanguage(urlLanguage);
  }, [urlLanguage]);

  const handleRetryFetch = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await bharatsetuApi.getSchemes();
      setSchemes(res.schemes);
    } catch (err) {
      setErrorMsg(normalizeApiError(err, 'Unable to load schemes directory.').message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryChange = (cat: SchemeCategory | 'All') => {
    setActiveCategory(cat);
    const params = new URLSearchParams();
    if (cat !== 'All') params.set('category', cat);
    if (language !== 'en') params.set('lang', language);
    router.replace(`/explore${params.toString() ? `?${params.toString()}` : ''}`, {
      scroll: false,
    });
  };

  const handleLanguageChange = (nextLanguage: LanguageCode) => {
    savePreferredLanguage(nextLanguage);
    const params = new URLSearchParams();
    if (activeCategory !== 'All') params.set('category', activeCategory);
    if (nextLanguage !== 'en') params.set('lang', nextLanguage);
    router.replace(`/explore${params.toString() ? `?${params.toString()}` : ''}`, {
      scroll: false,
    });
  };

  const categoryCounts = useMemo(() => {
    return SCHEME_CATEGORIES.reduce(
      (acc, cat) => {
        acc[cat] = schemes.filter((s) => s.category === cat).length;
        return acc;
      },
      {} as Record<SchemeCategory, number>
    );
  }, [schemes]);

  const filteredSchemes = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return schemes.filter((scheme) => {
      const catMatch = activeCategory === 'All' || scheme.category === activeCategory;
      const stateMatch =
        selectedState === 'All India' ||
        scheme.applicableState === 'All India' ||
        scheme.applicableState === selectedState;
      const localized = scheme.translations?.[language];
      const searchableText =
        language === 'en'
          ? [scheme.title, scheme.shortDescription, scheme.department].join(' ')
          : [localized?.title, localized?.shortDescription]
              .filter((value): value is string => Boolean(value?.trim()))
              .join(' ');
      const textMatch =
        !q ||
        searchableText.toLowerCase().includes(q);
      return catMatch && stateMatch && textMatch;
    });
  }, [schemes, activeCategory, selectedState, filterText, language]);

  return (
    <div lang={language} className="bg-slate-50/50 min-h-[calc(100vh-160px)] pb-16">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#0B1F3B] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">
            Explore Government Schemes by Sector
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-300">
            Browse verified central and state welfare programmes across seven key citizen domains.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Sector Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-5">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0',
              activeCategory === 'All'
                ? 'border-[#0B1F3B] bg-[#0B1F3B] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            )}
          >
            <span>{uiCopy.allSectorsLabel}</span>
            <span className="font-mono tabular-nums opacity-75">{schemes.length}</span>
          </button>

          {SCHEME_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0',
                  active
                    ? 'border-[#0B1F3B] bg-[#0B1F3B] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                )}
              >
                <CategoryIcon category={category} className="h-3.5 w-3.5" />
                <span>{localizeCategory(category, filterLanguage)}</span>
                <span className="font-mono tabular-nums opacity-75">
                  {categoryCounts[category] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Select scheme language"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {SUPPORTED_LANGUAGES.map((option) => (
              <button
                key={option.code}
                type="button"
                lang={option.code}
                onClick={() => handleLanguageChange(option.code)}
                aria-pressed={language === option.code}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  language === option.code
                    ? 'bg-[#0B1F3B] text-white'
                    : 'text-slate-700 hover:bg-white'
                )}
              >
                {option.nativeName}
              </button>
            ))}
          </div>

          <div className="relative flex-1 max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter schemes by title or ministry..."
              aria-label="Filter schemes by title or ministry"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3B] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="explore-state" className="text-xs font-medium text-slate-600 whitespace-nowrap">
              Jurisdiction:
            </label>
            <select
              id="explore-state"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#0B1F3B] focus:outline-none"
            >
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {localizeState(st, filterLanguage)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading / Error / Empty / Schemes Grid */}
        {isLoading && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <div key={s} className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
            ))}
          </div>
        )}

        {!isLoading && errorMsg && (
          <div className="mt-6">
            <ApiErrorState
              title="Schemes directory unavailable"
              message={errorMsg}
              onRetry={handleRetryFetch}
            />
          </div>
        )}

        {!isLoading && !errorMsg && filteredSchemes.length === 0 && (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3B]">
              No schemes match your current filter
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing the keyword filter or switching jurisdiction back to All India.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSelectedState('All India');
                setFilterText('');
              }}
              className="mt-4 rounded-lg bg-[#0B1F3B] px-4 py-2 text-sm font-medium text-white hover:bg-[#143360]"
            >
              Show All Schemes
            </button>
          </div>
        )}

        {!isLoading && !errorMsg && filteredSchemes.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} language={language} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
