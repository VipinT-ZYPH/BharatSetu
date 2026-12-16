import React from 'react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-[#0B1F3B]">
              BharatSetu
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
              Government Benefits. One Search. Every Language. Designed to help Indian citizens discover central and state welfare schemes across English, Hindi, and Marathi.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Retrieval Architecture: BharatGen Param 2 Embedding · FastAPI-Ready Client
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#0B1F3B]">Platform</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#0B1F3B] transition-colors">
                  Home Search
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#0B1F3B] transition-colors">
                  Search Schemes
                </Link>
              </li>
              <li>
                <Link href="/eligibility" className="hover:text-[#0B1F3B] transition-colors">
                  Eligibility Checker
                </Link>
              </li>
              <li>
                <Link href="/evaluation" className="hover:text-[#0B1F3B] transition-colors">
                  Evaluation Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#0B1F3B]">Scheme Categories</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              <li>
                <Link href="/explore?category=Agriculture" className="hover:text-[#0B1F3B] transition-colors">
                  Agriculture
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Education" className="hover:text-[#0B1F3B] transition-colors">
                  Education
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=Women+and+Child+Welfare"
                  className="hover:text-[#0B1F3B] transition-colors"
                >
                  Women & Child
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=Business+and+Entrepreneurship"
                  className="hover:text-[#0B1F3B] transition-colors"
                >
                  Business & MSME
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Employment" className="hover:text-[#0B1F3B] transition-colors">
                  Employment
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Housing" className="hover:text-[#0B1F3B] transition-colors">
                  Housing
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Social+Welfare" className="hover:text-[#0B1F3B] transition-colors">
                  Social Welfare
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} BharatSetu Civic Discovery Platform. Informational links point to verified official .gov.in portals.
          </p>
          <p>Languages: English · हिन्दी · मराठी</p>
        </div>
      </div>
    </footer>
  );
}
