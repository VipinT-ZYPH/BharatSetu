export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, '') || '',
  timeoutMs: Number(process.env.BHARATSETU_API_TIMEOUT_MS || 8000),
  retrievalModel: 'BharatGen Param 2 Embedding',
  endpoints: {
    search: '/api/v1/search',
    schemes: '/api/v1/schemes',
    schemeBySlug: (slug: string) => `/api/v1/schemes/${encodeURIComponent(slug)}`,
    eligibilityCheck: '/api/v1/eligibility/check',
    evaluationMetrics: '/api/v1/evaluation/metrics',
  },
} as const;

export function isFastApiConfigured(): boolean {
  return Boolean(API_CONFIG.baseUrl);
}
