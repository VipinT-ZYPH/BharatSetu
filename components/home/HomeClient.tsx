'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Cpu, FileSearch, ShieldCheck } from 'lucide-react';
import { SCHEME_CATEGORIES, Scheme, SchemeCategory } from '@/lib/api/types';
import { getUiCopy, SUPPORTED_LANGUAGES } from '@/lib/i18n/translations';
import { useLanguagePreference } from '@/lib/i18n/languagePreference';
import SearchInterface from '@/components/search/SearchInterface';
import SchemeCard from '@/components/schemes/SchemeCard';
import CategoryIcon from '@/components/schemes/CategoryIcon';

import ApiErrorState from '@/components/common/ApiErrorState';

interface HomeClientProps {
  featuredSchemes: Scheme[];
  categoryCounts: Record<SchemeCategory, number>;
  initialError?: string | null;
}

const CATEGORY_SUMMARIES: Record<SchemeCategory, string> = {
  Agriculture: 'Crop insurance, farmer income support, and solar irrigation subsidies.',
  Education: 'Post-matric scholarships, tuition waivers, and merit fellowships.',
  Healthcare: 'Health coverage, treatment support, and public health services.',
  'Women and Child Welfare': 'Maternity benefits, girl child savings, and monthly financial aid.',
  'Business and Entrepreneurship': 'Collateral-free MUDRA credit, PMEGP subsidies, and MSME support.',
  Employment: 'Guaranteed rural wage work, skill certification, and placement aid.',
  Housing: 'Urban and rural pucca house grants and home loan interest subsidies.',
  'Social Welfare': 'Cashless ₹5 lakh health assurance and guaranteed pension coverage.',
};

export default function HomeClient({
  featuredSchemes,
  categoryCounts,
  initialError,
}: HomeClientProps) {
  const [activeLanguage, setActiveLanguage] = useLanguagePreference();
  const copy = getUiCopy(activeLanguage);

  return (
    <div lang={activeLanguage} className="bg-white">
      {/* Hero Section with Dominant Natural-Language Search Workspace */}
      <section className="relative bg-[#0B1F3B] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs font-medium tracking-wider text-slate-300">
              Multilingual Civic Scheme Discovery · Powered by BharatGen Param 2 Embedding
            </p>
            <h1
              lang={activeLanguage}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]"
            >
              {copy.heroHeadline}
            </h1>
            <p
              lang={activeLanguage}
              className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {copy.heroSubheading}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-8 max-w-4xl text-slate-900"
          >
            <SearchInterface
              onLanguageChange={(lang) => setActiveLanguage(lang)}
            />
          </motion.div>

          {/* Subtle Proof Strip Directly Beneath Search */}
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>
                Languages: {SUPPORTED_LANGUAGES.map((language) => language.name).join(' · ')}
              </span>
              <span aria-hidden="true">·</span>
              <span>Central & State Ministries</span>
              <span aria-hidden="true">·</span>
              <span>Direct Official .gov.in Links</span>
            </div>
            <Link
              href="/eligibility"
              className="inline-flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline"
            >
              <span>Prefer guided matching? Try Eligibility Checker</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Scheme Categories */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F3B] sm:text-3xl">
                Popular Scheme Categories
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Browse government benefits organized across eight citizen welfare sectors.
              </p>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3B] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Categories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCHEME_CATEGORIES.map((category) => (
              <Link
                key={category}
                href={`/explore?category=${encodeURIComponent(category)}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-[#0B1F3B]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#0B1F3B] transition-colors group-hover:bg-[#0B1F3B] group-hover:text-white">
                      <CategoryIcon category={category} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {categoryCounts[category] || 0} indexed
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#0B1F3B]">
                    {category}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {CATEGORY_SUMMARIES[category]}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#0B1F3B] group-hover:text-[#D96B27] transition-colors">
                  <span>Browse sector</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}

            {/* 8th Grid Cell: Guided Eligibility Shortcut */}
            <Link
              href="/eligibility"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1F3B] p-5 text-white transition-colors duration-150 hover:bg-[#143360] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  Personalized Eligibility Check
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Enter your age, state, occupation, and annual income to match qualifying welfare schemes.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#F6A56E]">
                <span>Start Eligibility Check</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Schemes */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F3B] sm:text-3xl">
                Featured Government Schemes
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                High-impact central and state programmes with verified eligibility rules and direct official application links.
              </p>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3B] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Indexed Schemes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {initialError ? (
            <div className="mt-8">
              <ApiErrorState
                title="Featured schemes unavailable"
                message={initialError}
              />
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredSchemes.slice(0, 6).map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  language={activeLanguage}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How BharatSetu Works */}
      <section className="border-t border-slate-200 bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F3B] sm:text-3xl">
              How BharatSetu Works
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Built around dense multilingual vector retrieval rather than keyword guesswork or generative chatbots, ensuring faithful scheme attribution.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#0B1F3B]">
                <FileSearch className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-xs font-medium text-slate-500">01. Natural Query</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#0B1F3B]">
                Describe Needs in Your Language
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Describe everyday needs in any of 11 supported languages without knowing ministry acronyms or scheme codes.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#0B1F3B]">
                <Cpu className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-xs font-medium text-slate-500">02. Dense Retrieval</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#0B1F3B]">
                BharatGen Param 2 Embedding
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Queries use Param 2 multilingual embeddings to retrieve matching central and state scheme documents across languages.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#157A42]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-xs font-medium text-slate-500">03. Verified Action</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#0B1F3B]">
                Check Eligibility & Apply Officially
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Inspect structured eligibility criteria, required documents, application steps, and apply directly on official government portals.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3B]">
                Cross-Lingual Retrieval Transparency
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Inspect Recall@5, cross-language retrieval accuracy, and latency metrics on the Evaluation Dashboard.
              </p>
            </div>
            <Link
              href="/evaluation"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0B1F3B] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span>View Evaluation Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
