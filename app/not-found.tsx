import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs font-semibold text-slate-500">404 · Page Not Found</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1F3B]">
        Scheme or page not found
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        The requested government scheme record could not be located in the current index.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#143360]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to BharatSetu Home</span>
        </Link>
        <Link
          href="/explore"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F3B] hover:bg-slate-50"
        >
          Explore All Schemes
        </Link>
      </div>
    </div>
  );
}
