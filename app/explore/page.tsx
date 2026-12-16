import React, { Suspense } from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import { Scheme } from '@/lib/api/types';
import ExploreSchemesClient from '@/components/explore/ExploreSchemesClient';

export const dynamic = 'force-dynamic';

export default async function ExplorePage() {
  let schemes: Scheme[] = [];
  let initialError: string | null = null;

  try {
    const response = await bharatsetuApi.getSchemes();
    schemes = response.schemes;
  } catch (err) {
    initialError = normalizeApiError(
      err,
      'Unable to load schemes directory from the backend service.'
    ).message;
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
        </div>
      }
    >
      <ExploreSchemesClient initialSchemes={schemes} initialError={initialError} />
    </Suspense>
  );
}
