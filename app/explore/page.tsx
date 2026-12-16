import React, { Suspense } from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import ExploreSchemesClient from '@/components/explore/ExploreSchemesClient';

export default async function ExplorePage() {
  const schemes = await bharatsetuApi.listSchemes();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
        </div>
      }
    >
      <ExploreSchemesClient initialSchemes={schemes} />
    </Suspense>
  );
}
