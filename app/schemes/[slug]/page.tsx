import React from 'react';
import { notFound } from 'next/navigation';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import SchemeDetailsClient from '@/components/schemes/SchemeDetailsClient';

interface SchemePageProps {
  params: Promise<{ slug: string }>;
}

export default async function SchemeDetailsPage({ params }: SchemePageProps) {
  const { slug } = await params;
  const scheme = await bharatsetuApi.getSchemeBySlug(slug);

  if (!scheme) {
    notFound();
  }

  const sameCategory = await bharatsetuApi.listSchemes({ category: scheme.category });
  const relatedSchemes = sameCategory.filter((item) => item.id !== scheme.id).slice(0, 3);

  return <SchemeDetailsClient scheme={scheme} relatedSchemes={relatedSchemes} />;
}
