'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  Clock,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
} from 'lucide-react';
import { bharatsetuApi } from '@/lib/api/bharatsetuClient';
import { normalizeApiError } from '@/lib/api/errors';
import { EvaluationApiResponse, LanguageCode } from '@/lib/api/types';
import ApiErrorState from '@/components/common/ApiErrorState';
import { cn } from '@/lib/utils';

interface EvaluationDashboardClientProps {
  initialMetrics: EvaluationApiResponse | null;
  initialError?: string | null;
}

export default function EvaluationDashboardClient({
  initialMetrics,
  initialError = null,
}: EvaluationDashboardClientProps) {
  const [metrics, setMetrics] = useState<EvaluationApiResponse | null>(initialMetrics);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(initialError);
  const [selectedQueryLang, setSelectedQueryLang] = useState<'all' | LanguageCode>('all');

  const handleRetry = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await bharatsetuApi.getEvaluationMetrics();
      setMetrics(res);
    } catch (err) {
      setErrorMsg(
        normalizeApiError(err, 'Unable to load evaluation metrics from backend.').message
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="h-32 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
      </div>
    );
  }

  if (errorMsg || !metrics) {
    return (
      <div className="bg-slate-50/50 min-h-[calc(100vh-160px)] pb-16">
        <section className="border-b border-slate-200 bg-[#0B1F3B] py-10 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">
              Evaluation Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Dense multilingual retrieval performance for BharatGen Param 2 Embedding.
            </p>
          </div>
        </section>
        <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
          <ApiErrorState
            title="Evaluation metrics unavailable"
            message={errorMsg || 'No evaluation telemetry returned by backend.'}
            onRetry={handleRetry}
          />
        </div>
      </div>
    );
  }

  const filteredMatrix =
    selectedQueryLang === 'all'
      ? metrics.crossLingualMatrix
      : metrics.crossLingualMatrix.filter((row) => row.queryCode === selectedQueryLang);
  const hasEvaluationSamples = metrics.crossLingualMatrix.some((row) => row.sampleCount > 0);
  const hasLatencyData = metrics.avgRetrievalLatencyMs > 0;

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-160px)] pb-16">
      {/* Header */}
      <section className="border-b border-slate-200 bg-[#0B1F3B] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-slate-300">
                Retrieval & Cross-Lingual Benchmark Suite
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white">
                Evaluation Dashboard
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Retrieval evaluation for {metrics.modelName} (
                {metrics.embeddingDimensions > 0
                  ? `${metrics.embeddingDimensions}-dim`
                  : 'embedding dimensions not configured'}
                ) using the available multilingual documents; actual coverage is reported below.
              </p>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-300">
              <p>Last Evaluated · {metrics.source === 'fastapi' ? 'FastAPI Live' : 'Mock Benchmark'}</p>
              <p className="font-mono text-sm font-semibold text-white tabular-nums">
                {metrics.lastEvaluatedDate || 'Not evaluated'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 space-y-8">
        {/* Top 4 KPI Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Total Indexed Schemes</span>
              <Database className="h-4 w-4 text-[#0B1F3B]" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-[#0B1F3B] tabular-nums">
              {metrics.totalIndexedSchemes.toLocaleString('en-IN')}
            </p>
            <p className="mt-1.5 text-xs text-slate-500 font-mono tabular-nums">
              {metrics.totalEmbeddedDocuments.toLocaleString('en-IN')} embedded ·{' '}
              {metrics.totalMultilingualDocuments.toLocaleString('en-IN')} language documents
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Supported Languages</span>
              <Globe className="h-4 w-4 text-[#D96B27]" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-[#0B1F3B] tabular-nums">
              {metrics.supportedLanguages.length}
            </p>
            <p className="mt-1.5 text-xs text-slate-600">
              English · हिन्दी · मराठी
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Recall@5 (Overall)</span>
              <BarChart3 className="h-4 w-4 text-[#157A42]" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-[#157A42] tabular-nums">
              {hasEvaluationSamples ? `${(metrics.recallAt5 * 100).toFixed(1)}%` : 'Not evaluated'}
            </p>
            <p className="mt-1.5 text-xs text-slate-500 font-mono tabular-nums">
              {hasEvaluationSamples
                ? `Recall@10: ${(metrics.recallAt10 * 100).toFixed(1)}% · MRR@10: ${metrics.mrrAt10.toFixed(3)}`
                : 'No labeled retrieval evaluation data'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Average Retrieval Latency</span>
              <Clock className="h-4 w-4 text-[#0B1F3B]" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold text-[#0B1F3B] tabular-nums">
              {hasLatencyData ? `${metrics.avgRetrievalLatencyMs.toFixed(1)} ms` : 'Not measured'}
            </p>
            <p className="mt-1.5 text-xs text-slate-500 font-mono tabular-nums">
              {hasLatencyData
                ? `P95 Latency: ${metrics.p95RetrievalLatencyMs.toFixed(1)} ms`
                : 'Search instrumentation is not available yet'}
            </p>
          </div>
        </div>

        {/* Cross-Language Retrieval Statistics Matrix */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Cross-Language Retrieval Statistics
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                {hasEvaluationSamples ? (
                  <>
                    Query-language to document-language retrieval evaluation · Mean Cross-Lingual
                    Recall@5:{' '}
                    <span className="font-mono font-semibold text-[#157A42] tabular-nums">
                      {(metrics.crossLingualAccuracyAvg * 100).toFixed(1)}%
                    </span>
                  </>
                ) : (
                  'No labeled cross-lingual evaluation queries are available yet.'
                )}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { code: 'all', label: 'All Pairs' },
                  { code: 'en', label: 'English Query' },
                  { code: 'hi', label: 'Hindi Query' },
                  { code: 'mr', label: 'Marathi Query' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.code}
                  type="button"
                  onClick={() => setSelectedQueryLang(tab.code)}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
                    selectedQueryLang === tab.code
                      ? 'bg-[#0B1F3B] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3B]'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 pr-4">Query Language</th>
                  <th className="py-3 px-4">Target Document Language</th>
                  <th className="py-3 px-4 text-right">Recall@5</th>
                  <th className="py-3 px-4 text-right">MRR@10</th>
                  <th className="py-3 px-4 text-right">Mean Cosine Sim</th>
                  <th className="py-3 pl-4 text-right">Eval Queries</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredMatrix.map((row) => (
                  <tr
                    key={`${row.queryCode}-${row.documentCode}`}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3 pr-4 font-medium text-[#0B1F3B]">
                      {row.queryLanguage}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.documentLanguage}</td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-[#157A42] tabular-nums">
                      {row.sampleCount > 0 ? `${(row.recallAt5 * 100).toFixed(1)}%` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-700 tabular-nums">
                      {row.sampleCount > 0 ? row.mrrAt10.toFixed(3) : '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-700 tabular-nums">
                      {row.sampleCount > 0 ? row.avgCosineSimilarity.toFixed(2) : '—'}
                    </td>
                    <td className="py-3 pl-4 text-right font-mono text-slate-500 tabular-nums">
                      {row.sampleCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom 2-Column Split: Category Recall@5 + Latency & FastAPI Readiness */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Category Recall@5 Bar Chart */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#0B1F3B]" />
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Recall@5 by Welfare Category
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {hasEvaluationSamples
                ? 'Labeled retrieval evaluation grouped by scheme category.'
                : 'Scheme counts are available; retrieval scores require a labeled evaluation set.'}
            </p>

            <div className="mt-6 space-y-4">
              {metrics.categoryMetrics.map((item) => {
                const pct = Number((item.recallAt5 * 100).toFixed(1));
                return (
                  <div key={item.category}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800">{item.category}</span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        {hasEvaluationSamples
                          ? `${pct}% · ${item.indexedSchemes} schemes · ${item.avgLatencyMs.toFixed(1)} ms`
                          : `${item.indexedSchemes} schemes · not evaluated`}
                      </span>
                    </div>
                    {hasEvaluationSamples && (
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-md bg-slate-100">
                        <div
                          className="h-full rounded-md bg-[#0B1F3B]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Latency Breakdown & Backend Contract */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#D96B27]" />
                <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                  Retrieval Pipeline Latency
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                {hasLatencyData
                  ? `Measured retrieval pipeline latency (${metrics.avgRetrievalLatencyMs.toFixed(1)} ms mean end-to-end).`
                  : 'Latency data will appear after embedding search is configured and instrumented.'}
              </p>

              <div className="mt-5 space-y-3.5">
                {metrics.latencyBreakdown.length === 0 && (
                  <p className="text-xs text-slate-500">No retrieval latency measurements are available.</p>
                )}
                {metrics.latencyBreakdown.map((stage) => {
                  const share = Math.round((stage.durationMs / metrics.avgRetrievalLatencyMs) * 100);
                  return (
                    <div key={stage.stage} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">{stage.stage}</span>
                        <span className="font-mono font-semibold text-[#0B1F3B] tabular-nums">
                          {stage.durationMs.toFixed(1)} ms ({share}%)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-[#157A42]" />
                <h2 className="font-display text-base font-bold text-[#0B1F3B]">
                  FastAPI Backend Integration Contract
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Configured via <code className="font-mono text-[#0B1F3B]">NEXT_PUBLIC_API_BASE_URL</code>. Mock data is disabled by default in production.
              </p>
              <dl className="mt-4 space-y-2 text-xs font-mono text-slate-700">
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">Embedding Model</dt>
                  <dd className="font-semibold text-[#0B1F3B]">{metrics.modelName}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">Semantic Search</dt>
                  <dd>POST /api/search</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">Schemes & Details</dt>
                  <dd>GET /api/schemes · /&#123;id&#125;</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">Similar & Eligibility</dt>
                  <dd>GET /similar · POST /eligibility/check</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Evaluation Metrics</dt>
                  <dd>GET /api/evaluation</dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
