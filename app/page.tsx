import React from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import { SCHEME_CATEGORIES, Scheme, SchemeCategory } from '@/lib/api/types';
import HomeClient from '@/components/home/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let allSchemes: Scheme[] = [];
  let initialError: string | null = null;

  try {
    const response = await bharatsetuApi.getSchemes();
    allSchemes = response.schemes;
  } catch (err) {
    initialError = normalizeApiError(
      err,
      'Unable to load government schemes from the backend service.'
    ).message;
  }

  const featuredSchemes = allSchemes.filter((s) => s.featured);

  const categoryCounts = SCHEME_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = allSchemes.filter((s) => s.category === cat).length;
      return acc;
    },
    {} as Record<SchemeCategory, number>
  );

  return (
    <HomeClient
      featuredSchemes={featuredSchemes.length > 0 ? featuredSchemes : allSchemes.slice(0, 6)}
      categoryCounts={categoryCounts}
      initialError={initialError}
    />
  );
}
