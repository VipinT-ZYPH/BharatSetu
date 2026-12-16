import React from 'react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import EvaluationDashboardClient from '@/components/evaluation/EvaluationDashboardClient';

export default async function EvaluationPage() {
  const metrics = await bharatsetuApi.getEvaluationMetrics();

  return <EvaluationDashboardClient metrics={metrics} />;
}
