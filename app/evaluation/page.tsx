import React from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import { EvaluationApiResponse } from '@/lib/api/types';
import EvaluationDashboardClient from '@/components/evaluation/EvaluationDashboardClient';

export const dynamic = 'force-dynamic';

export default async function EvaluationPage() {
  let metrics: EvaluationApiResponse | null = null;
  let initialError: string | null = null;

  try {
    metrics = await bharatsetuApi.getEvaluationMetrics();
  } catch (err) {
    initialError = normalizeApiError(
      err,
      'Unable to retrieve evaluation metrics from the backend service.'
    ).message;
  }

  return <EvaluationDashboardClient initialMetrics={metrics} initialError={initialError} />;
}
