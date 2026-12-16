'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpDown, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import {
  INDIAN_STATES,
  LanguageCode,
  SCHEME_CATEGORIES,
  SchemeCategory,
  SearchResponse,
} from '@/lib/api/types';
import SearchInterface from '@/components/search/SearchInterface';
import SchemeCard from '@/components/schemes/SchemeCard';

export default function SearchResultsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const initialLang = (searchParams.get('lang') as LanguageCode) || 'en';
  const initialState = searchParams.get('state') || 'All India';
  const initialCategory = (searchParams.get('category') as SchemeCategory | 'All') || 'All';

  const [query, setQuery] = useState(initialQuery);
  const [language, setLanguage] = useState<LanguageCode>(
    ['en', 'hi', 'mr'].includes(initialLang) ? initialLang : 'en'
  );
  const [selectedState, setSelectedState] = useState(initialState);
  const [selectedCategory, setSelectedCategory] = useState<SchemeCategory | 'All'>(initialCategory);
  const [govLevelFilter, setGovLevelFilter] = useState<'All' | 'Central' | 'Centrally Sponsored' | 'State'>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'verified' | 'alphabetical'>('relevance');

  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function runSearch() {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const res = await bharatsetuApi.searchSchemes({
          query,
          language,
          state: selectedState,
          category: selectedCategory,
          sortBy,
        });
        if (!cancelled) {
          setResponse(res);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : 'Unable to retrieve schemes from the search service.'
          );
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
    };
  }, [query, language, selectedState, selectedCategory, sortBy]);

  const syncUrlParams = (next: {
    query: string;
    language: LanguageCode;
    state: string;
    category: SchemeCategory | 'All';
  }) => {
    const params = new URLSearchParams();
    if (next.query) params.set('q', next.query);
    params.set('lang', next.language);
    if (next.state && next.state !== 'All India') params.set('state', next.state);
    if (next.category && next.category !== 'All') params.set('category', next.category);
    router.replace(`/search?${params.toString()}`, { scroll: false });
  };

  const handleSearchSubmit = (params: {
    query: string;
    language: LanguageCode;
    state: string;
    category: SchemeCategory | 'All';
  }) => {
    setQuery(params.query);
    setLanguage(params.language);
    setSelectedState(params.state);
    setSelectedCategory(params.category);
    syncUrlParams(params);
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedState('All India');
    setSelectedCategory('All');
    setGovLevelFilter('All');
    setSortBy('relevance');
    syncUrlParams({
      query: '',
      language,
      state: 'All India',
      category: 'All',
    });
  };

  const displayedResults = useMemo(() => {
    if (!response) return [];
    if (govLevelFilter === 'All') return response.results;
    return response.results.filter((item) => item.scheme.governmentLevel === govLevelFilter);
  }, [response, govLevelFilter]);

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-160px)]">
      {/* Top Search Workspace Strip */}
      <section className="border-b border-slate-200 bg-[#0B1F3B] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Semantic Scheme Search
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Search across central and state welfare programmes in English, Hindi, or Marathi.
          </p>
          <div className="mt-5">
            <SearchInterface
              key={`${query}-${language}-${selectedState}-${selectedCategory}`}
              initialQuery={query}
              initialLanguage={language}
              initialState={selectedState}
              initialCategory={selectedCategory}
              onLanguageChange={(lang) => {
                setLanguage(lang);
                syncUrlParams({ query, language: lang, state: selectedState, category: selectedCategory });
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
                  <p className="text-xs font-semibold text-slate-700">Sector Category</p>
                  <div className="mt-2 flex flex-col gap-1">
                    {(['All', ...SCHEME_CATEGORIES] as const).map((cat) => {
                      const active = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat);
                            syncUrlParams({ query, language, state: selectedState, category: cat });
                          }}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#0B1F3B] text-white'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3B]'
                          }`}
                        >
                          <span className="truncate">{cat === 'All' ? 'All Categories' : cat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* State Filter */}
                <div className="border-t border-slate-100 pt-4">
                  <label htmlFor="refine-state" className="block text-xs font-semibold text-slate-700">
                    Applicable State / UT
                  </label>
                  <select
                    id="refine-state"
                    value={selectedState}
                    onChange={(e) => {
                      const nextState = e.target.value;
                      setSelectedState(nextState);
                      syncUrlParams({ query, language, state: nextState, category: selectedCategory });
                    }}
                    className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#0B1F3B] focus:outline-none"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Government Level Filter */}
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-700">Government Level</p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(['All', 'Central', 'Centrally Sponsored', 'State'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setGovLevelFilter(lvl)}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          govLevelFilter === lvl
                            ? 'border-[#0B1F3B] bg-[#0B1F3B] text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {lvl === 'Centrally Sponsored' ? 'Joint' : lvl}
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
                  ) : (
                    <>
                      <span className="font-mono tabular-nums">{displayedResults.length}</span>{' '}
                      {displayedResults.length === 1 ? 'scheme' : 'schemes'} matched
                      {query.trim() ? ` for "${query.trim()}"` : ''}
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
                        {response.source === 'fastapi' ? 'FastAPI Vector Index' : 'Local Preview Index'}
                      </span>
                    </>
                  ) : null}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-schemes" className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  <span>Sort by</span>
                </label>
                <select
                  id="sort-schemes"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'relevance' | 'verified' | 'alphabetical')}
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
              <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
                <p className="font-semibold">Search request failed</p>
                <p className="mt-1">{errorMsg}</p>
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

            {/* Results Grid */}
            {!isLoading && !errorMsg && displayedResults.length > 0 && (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
