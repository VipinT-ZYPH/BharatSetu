import React from 'react';
import { notFound } from 'next/navigation';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { BharatSetuApiError, normalizeApiError } from '@/lib/api/errors';
import { Scheme, SimilarSchemeItem } from '@/lib/api/types';
import SchemeDetailsClient from '@/components/schemes/SchemeDetailsClient';

export const dynamic = 'force-dynamic';

interface SchemePageProps {
  params: Promise<{ slug: string }>;
}

export default async function SchemeDetailsPage({ params }: SchemePageProps) {
  const { slug } = await params;

  let scheme: Scheme | null = null;
  let initialSimilarSchemes: SimilarSchemeItem[] = [];
  let initialError: string | null = null;

  try {
    const detail = await bharatsetuApi.getSchemeById(slug);
    scheme = detail.scheme;

    try {
      const similar = await bharatsetuApi.getSimilarSchemes(scheme.id, 3);
      initialSimilarSchemes = similar.similarSchemes;
    } catch {
      // Client component will offer retry if similar schemes fetch fails
    }
  } catch (err) {
    if (err instanceof BharatSetuApiError && err.status === 404) {
      notFound();
    }
    initialError = normalizeApiError(
      err,
      'Unable to fetch scheme details from the backend service.'
    ).message;
  }

  return (
    <SchemeDetailsClient
      scheme={scheme}
      initialSimilarSchemes={initialSimilarSchemes}
      initialError={initialError}
    />
  );
}
