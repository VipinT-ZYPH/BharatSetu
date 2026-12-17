'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Globe, MapPin, Search, Layers } from 'lucide-react';
import {
  INDIAN_STATES,
  LanguageCode,
  SCHEME_CATEGORIES,
  SchemeCategory,
} from '@/lib/api/types';
import {
  getUiCopy,
  isUiTranslationAvailable,
  SUPPORTED_LANGUAGES,
} from '@/lib/i18n/translations';
import { useLanguagePreference } from '@/lib/i18n/languagePreference';
import { localizeCategory, localizeState } from '@/lib/i18n/schemeLocalization';
import { cn } from '@/lib/utils';

interface SearchInterfaceProps {
  initialQuery?: string;
  initialState?: string;
  initialCategory?: SchemeCategory | 'All';
  onLanguageChange?: (lang: LanguageCode) => void;
  onSubmitSearch?: (params: {
    query: string;
    language: LanguageCode;
    state: string;
    category: SchemeCategory | 'All';
  }) => void;
  compact?: boolean;
}

export default function SearchInterface({
  initialQuery = '',
  initialState = 'All India',
  initialCategory = 'All',
  onLanguageChange,
  onSubmitSearch,
  compact = false,
}: SearchInterfaceProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [language, setPreferredLanguage] = useLanguagePreference();
  const [selectedState, setSelectedState] = useState(initialState);
  const [selectedCategory, setSelectedCategory] = useState<SchemeCategory | 'All'>(initialCategory);

  const copy = getUiCopy(language);
  const filterLanguage = isUiTranslationAvailable(language) ? language : 'en';

  const handleLangSelect = (code: LanguageCode) => {
    setPreferredLanguage(code);
    onLanguageChange?.(code);
  };

  const triggerSearch = (overrideQuery?: string) => {
    const finalQuery = (overrideQuery ?? query).trim();
    if (onSubmitSearch) {
      onSubmitSearch({
        query: finalQuery,
        language,
        state: selectedState,
        category: selectedCategory,
      });
      return;
    }

    const params = new URLSearchParams();
    if (finalQuery) params.set('q', finalQuery);
    params.set('lang', language);
    if (selectedState && selectedState !== 'All India') params.set('state', selectedState);
    if (selectedCategory && selectedCategory !== 'All') params.set('category', selectedCategory);
    router.push(`/search?${params.toString()}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSearch();
  };

  return (
    <div className={cn('rounded-xl border border-slate-200 bg-white', compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7')}>
      {/* Top Row: Language Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <Globe className="h-4 w-4 text-[#0B1F3B]" />
          <span>{copy.queryLanguageLabel}</span>
        </div>

        <div
          role="group"
          aria-label={copy.queryLanguageLabel}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                lang={lang.code}
                onClick={() => handleLangSelect(lang.code)}
                className={cn(
                  'rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]',
                  active
                    ? 'bg-[#0B1F3B] text-white'
                    : 'text-slate-700 hover:bg-white/70 hover:text-[#0B1F3B]'
                )}
              >
                {lang.nativeName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Search Form */}
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="bharatsetu-search-input" className="sr-only">
            Describe the government scheme or benefit you need
          </label>
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              />
              <input
                id="bharatsetu-search-input"
                type="text"
                lang={language}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="h-13 w-full rounded-lg border border-slate-300 bg-slate-50/50 pl-11 pr-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B1F3B] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              lang={language}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-[#D96B27] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
            >
              <Search className="h-4 w-4" />
              <span>{copy.searchButton}</span>
            </button>
          </div>
        </div>

        {/* Filters Row: State & Category */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bharatsetu-state-select"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600"
            >
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              <span>{copy.stateLabel}</span>
            </label>
            <select
              id="bharatsetu-state-select"
              lang={language}
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#0B1F3B] focus:outline-none"
            >
              {INDIAN_STATES.map((stateName) => (
                <option key={stateName} value={stateName}>
                  {localizeState(stateName, filterLanguage)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="bharatsetu-category-select"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600"
            >
              <Layers className="h-3.5 w-3.5 text-slate-500" />
              <span>{copy.categoryLabel}</span>
            </label>
            <select
              id="bharatsetu-category-select"
              lang={language}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as SchemeCategory | 'All')}
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#0B1F3B] focus:outline-none"
            >
              <option value="All">{copy.allCategoriesLabel}</option>
              {SCHEME_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {localizeCategory(cat, filterLanguage)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      {/* Multilingual Sample Queries (only on Home / non-compact mode) */}
      {!compact && (
        <div lang={language} className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-xs font-medium text-slate-500">{copy.sampleQueriesLabel}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {copy.sampleQueries.map((sample) => (
              <button
                key={sample.query}
                type="button"
                onClick={() => {
                  setQuery(sample.query);
                  triggerSearch(sample.query);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-[#0B1F3B]/40 hover:bg-white hover:text-[#0B1F3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
