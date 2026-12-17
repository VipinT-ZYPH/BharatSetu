'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import {
  INDIAN_STATES,
  LanguageCode,
  SCHEME_CATEGORIES,
  SchemeCategory,
  SearchApiResponse,
  isLanguageCode,
} from '@/lib/api/types';
import {
  isUiTranslationAvailable,
} from '@/lib/i18n/translations';
import {
  localizeCategory,
  localizeGovernmentLevel,
  localizeState,
  getSchemeUiCopy,
} from '@/lib/i18n/schemeLocalization';
import { savePreferredLanguage, useLanguagePreference } from '@/lib/i18n/languagePreference';
import SearchInterface from '@/components/search/SearchInterface';
import SchemeCard from '@/components/schemes/SchemeCard';
import ApiErrorState from '@/components/common/ApiErrorState';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 6;

export default function SearchResultsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const initialLangParam = searchParams.get('lang');
  const [language] = useLanguagePreference();
  const initialState = searchParams.get('state') || 'All India';
  const initialCategory = (searchParams.get('category') as SchemeCategory | 'All') || 'All';
  const initialPage = Math.max(1, Number(searchParams.get('page') || 1) || 1);

  const [query, setQuery] = useState(initialQuery);
  const [selectedState, setSelectedState] = useState(initialState);
  const [selectedCategory, setSelectedCategory] = useState<SchemeCategory | 'All'>(initialCategory);
  const [govLevelFilter, setGovLevelFilter] = useState<
    'All' | 'Central' | 'Centrally Sponsored' | 'State'
  >('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'verified' | 'alphabetical'>('relevance');
  const [page, setPage] = useState<number>(initialPage);

  const [response, setResponse] = useState<SearchApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  const syncUrlParams = useCallback(
    (next: {
      query: string;
      language: LanguageCode;
      state: string;
      category: SchemeCategory | 'All';
      page: number;
    }) => {
      const params = new URLSearchParams();
      if (next.query) params.set('q', next.query);
      params.set('lang', next.language);
      if (next.state && next.state !== 'All India') params.set('state', next.state);
      if (next.category && next.category !== 'All') params.set('category', next.category);
      if (next.page > 1) params.set('page', String(next.page));
      router.replace(`/search?${params.toString()}`, { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    if (isLanguageCode(initialLangParam)) {
      savePreferredLanguage(initialLangParam);
      return;
    }
  }, [initialLangParam]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function runSearch() {
      setIsLoading(true);
      setErrorMsg(null);
      setResponse(null);
      try {
        const res = await bharatsetuApi.searchSchemes({
          query,
          language,
          state: selectedState,
          category: selectedCategory,
          governmentLevel: govLevelFilter,
          sortBy,
          page,
          pageSize: PAGE_SIZE,
        }, controller.signal);
        if (!cancelled) {
          setResponse(res);
        }
      } catch (err) {
        if (!cancelled) {
          const normalized = normalizeApiError(
            err,
            'Unable to retrieve schemes from the search service.'
          );
          setErrorMsg(normalized.message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    runSearch();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [query, language, selectedState, selectedCategory, govLevelFilter, sortBy, page, retryCounter]);

  const handleSearchSubmit = (params: {
    query: string;
    language: LanguageCode;
    state: string;
    category: SchemeCategory | 'All';
  }) => {
    setQuery(params.query);
    savePreferredLanguage(params.language);
    setSelectedState(params.state);
    setSelectedCategory(params.category);
    setPage(1);
    syncUrlParams({ ...params, page: 1 });
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedState('All India');
    setSelectedCategory('All');
    setGovLevelFilter('All');
    setSortBy('relevance');
    setPage(1);
    syncUrlParams({
      query: '',
      language,
      state: 'All India',
      category: 'All',
      page: 1,
    });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    syncUrlParams({
      query,
      language,
      state: selectedState,
      category: selectedCategory,
      page: nextPage,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const displayedResults = response?.results || [];
  const copy = getSchemeUiCopy(language);
  const filterLanguage = isUiTranslationAvailable(language) ? language : 'en';
  const totalResults = response?.totalResults || 0;
  const totalPages = response?.totalPages || 1;
  const currentPage = response?.page || page;
  const startItem = totalResults === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(totalResults, currentPage * PAGE_SIZE);

  return (
    <div lang={language} className="bg-slate-50/50 min-h-[calc(100vh-160px)]">
      {/* Top Search Workspace Strip */}
      <section className="border-b border-slate-200 bg-[#0B1F3B] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Semantic Scheme Search
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Search across central and state welfare programmes in any supported language.
          </p>
          <div className="mt-5">
            <SearchInterface
              key={`${query}-${language}-${selectedState}-${selectedCategory}`}
              initialQuery={query}
              initialState={selectedState}
              initialCategory={selectedCategory}
              onLanguageChange={(lang) => {
                savePreferredLanguage(lang);
                setPage(1);
                syncUrlParams({
                  query,
                  language: lang,
                  state: selectedState,
                  category: selectedCategory,
                  page: 1,
                });
              }}
              onSubmitSearch={handleSearchSubmit}
              compact
            />
          </div>
        </div>
      </section>

      {/* Main Content: Filters + Results */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Filter Rail */}
          <aside className="lg:col-span-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3B]">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Refine Results</span>
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3B] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-4 space-y-5">
                {/* Category Filter */}
                <div>
                  <p className="text-xs font-semibold text-slate-700">{copy.categoryLabel}</p>
                  <div className="mt-2 flex flex-col gap-1">
                    {(['All', ...SCHEME_CATEGORIES] as const).map((cat) => {
                      const active = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat);
                            setPage(1);
                            syncUrlParams({
                              query,
                              language,
                              state: selectedState,
                              category: cat,
                              page: 1,
                            });
                          }}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#0B1F3B] text-white'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3B]'
                          }`}
                        >
                          <span className="truncate">
                            {cat === 'All' ? copy.allCategories : localizeCategory(cat, filterLanguage)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* State Filter */}
                <div className="border-t border-slate-100 pt-4">
                  <label htmlFor="refine-state" className="block text-xs font-semibold text-slate-700">
                    {copy.applicableJurisdiction}
                  </label>
                  <select
                    id="refine-state"
                    lang={language}
                    value={selectedState}
                    onChange={(e) => {
                      const nextState = e.target.value;
                      setSelectedState(nextState);
                      setPage(1);
                      syncUrlParams({
                        query,
                        language,
                        state: nextState,
                        category: selectedCategory,
                        page: 1,
                      });
                    }}
                    className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#0B1F3B] focus:outline-none"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {localizeState(st, filterLanguage)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Government Level Filter */}
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-700">{copy.governmentLevel}</p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(['All', 'Central', 'Centrally Sponsored', 'State'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setGovLevelFilter(lvl);
                          setPage(1);
                        }}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          govLevelFilter === lvl
                            ? 'border-[#0B1F3B] bg-[#0B1F3B] text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {lvl === 'All'
                          ? copy.all
                          : localizeGovernmentLevel(lvl, filterLanguage)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Results Column */}
          <div className="lg:col-span-9">
            {/* Summary & Sort Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-[#0B1F3B]">
                  {isLoading ? (
                    'Searching indexed schemes...'
                  ) : errorMsg ? (
                    'Search temporarily unavailable'
                  ) : (
                    <>
                      <span className="font-mono tabular-nums">{totalResults}</span>{' '}
                      {totalResults === 1 ? 'scheme' : 'schemes'} matched
                      {query.trim() ? (
                        <span lang={language}> for &ldquo;{query.trim()}&rdquo;</span>
                      ) : (
                        ''
                      )}
                    </>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Model: BharatGen Param 2 Embedding
                  {response ? (
                    <>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">Latency {response.latencyMs} ms</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>
                        {response.source === 'fastapi' ? 'FastAPI Vector Index' : 'Local Mock Index'}
                      </span>
                    </>
                  ) : null}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-schemes"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  <span>Sort by</span>
                </label>
                <select
                  id="sort-schemes"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as 'relevance' | 'verified' | 'alphabetical');
                    setPage(1);
                  }}
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 focus:border-[#0B1F3B] focus:outline-none"
                >
                  <option value="relevance">Relevance Score</option>
                  <option value="verified">Recently Verified</option>
                  <option value="alphabetical">Alphabetical (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Error State */}
            {errorMsg && (
              <div className="mt-6">
                <ApiErrorState
                  title="Search service unavailable"
                  message={errorMsg}
                  onRetry={() => setRetryCounter((c) => c + 1)}
                />
              </div>
            )}

            {/* Loading Skeletons */}
            {isLoading && (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {[1, 2, 3, 4].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <div className="h-3 w-40 rounded bg-slate-200" />
                    <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
                    <div className="mt-3 h-3 w-1/2 rounded bg-slate-100" />
                    <div className="mt-5 space-y-2">
                      <div className="h-3 w-full rounded bg-slate-100" />
                      <div className="h-3 w-5/6 rounded bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !errorMsg && displayedResults.length === 0 && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3B]">
                  No matching government schemes found
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  Try broadening your description, switching state filter to All India, or resetting category filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3B] px-4 py-2 text-sm font-medium text-white hover:bg-[#143360]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset Search & Filters</span>
                </button>
              </div>
            )}

            {/* Results Grid + Pagination */}
            {!isLoading && !errorMsg && displayedResults.length > 0 && (
              <>
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {displayedResults.map((item) => (
                    <SchemeCard
                      key={item.scheme.id}
                      scheme={item.scheme}
                      language={language}
                      relevanceScore={item.relevanceScore}
                    />
                  ))}
                </div>

                {/* Pagination Bar */}
                <nav
                  aria-label="Search results pagination"
                  className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 sm:flex-row"
                >
                  <p className="text-xs text-slate-600">
                    Showing{' '}
                    <span className="font-mono font-semibold text-[#0B1F3B] tabular-nums">
                      {startItem}–{endItem}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono font-semibold text-[#0B1F3B] tabular-nums">
                      {totalResults}
                    </span>{' '}
                    schemes
                  </p>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={!response?.hasPrevPage}
                      onClick={() => handlePageChange(currentPage - 1)}
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-current={pageNum === currentPage ? 'page' : undefined}
                        className={cn(
                          'inline-flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors',
                          pageNum === currentPage
                            ? 'border-[#0B1F3B] bg-[#0B1F3B] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        )}
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={!response?.hasNextPage}
                      onClick={() => handlePageChange(currentPage + 1)}
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </nav>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
