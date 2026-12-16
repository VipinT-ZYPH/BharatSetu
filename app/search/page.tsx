import React, { Suspense } from 'react';
import SearchResultsClient from '@/components/search/SearchResultsClient';

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
        </div>
      }
    >
      <SearchResultsClient />
    </Suspense>
  );
}
