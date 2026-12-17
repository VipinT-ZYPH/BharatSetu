import React from 'react';
import { notFound } from 'next/navigation';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { BharatSetuApiError, normalizeApiError } from '@/lib/api/errors';
import { isLanguageCode, LanguageCode, Scheme, SimilarSchemeItem } from '@/lib/api/types';
import SchemeDetailsClient from '@/components/schemes/SchemeDetailsClient';

export const dynamic = 'force-dynamic';

interface SchemePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
}

export default async function SchemeDetailsPage({
  params,
  searchParams,
}: SchemePageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const requestedLanguage = Array.isArray(query.lang) ? query.lang[0] : query.lang;
  const language: LanguageCode | undefined = isLanguageCode(requestedLanguage)
    ? requestedLanguage
    : undefined;
  const requestLanguage = language ?? 'en';

  let scheme: Scheme | null = null;
  let initialSimilarSchemes: SimilarSchemeItem[] = [];
  let initialError: string | null = null;

  try {
    const detail = await bharatsetuApi.getSchemeById(slug, requestLanguage);
    scheme = detail.scheme;

    try {
      const similar = await bharatsetuApi.getSimilarSchemes(scheme.id, 3, requestLanguage);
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
      initialLanguage={language}
      initialSimilarSchemes={initialSimilarSchemes}
      initialError={initialError}
    />
  );
}
