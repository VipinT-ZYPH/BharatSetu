import React from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { SCHEME_CATEGORIES, SchemeCategory } from '@/lib/api/types';
import HomeClient from '@/components/home/HomeClient';

export default async function HomePage() {
  const allSchemes = await bharatsetuApi.listSchemes();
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
    />
  );
}
