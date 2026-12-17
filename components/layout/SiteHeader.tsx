'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguagePreference } from '@/lib/i18n/languagePreference';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/search', label: 'Search' },
  { href: '/explore', label: 'Explore' },
  { href: '/evaluation', label: 'Evaluation' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language] = useLanguagePreference();
  const withLanguage = (href: string) =>
    language === 'en' ? href : `${href}?lang=${language}`;

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#D96B27] via-slate-200 to-[#157A42]" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-[#0B1F3B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3B]"
        >
          BharatSetu
        </Link>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={withLanguage(link.href)}
                className={cn(
                  'relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3B]',
                  active
                    ? 'text-[#0B1F3B]'
                    : 'text-slate-600 hover:text-[#0B1F3B]'
                )}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0B1F3B]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={withLanguage('/eligibility')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0B1F3B] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#143360] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
          >
            Check Eligibility
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={withLanguage(link.href)}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors',
                    active
                      ? 'bg-slate-100 text-[#0B1F3B]'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={withLanguage('/eligibility')}
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-[#0B1F3B] px-4 text-sm font-medium text-white hover:bg-[#143360]"
            >
              Check Eligibility
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
