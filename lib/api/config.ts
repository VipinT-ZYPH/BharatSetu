export const API_CONFIG = {
  baseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, ''),
  timeoutMs: Number(process.env.NEXT_PUBLIC_API_TIMEOUT_MS || 10000),
  retrievalModel: 'BharatGen Param 2 Embedding',
  endpoints: {
    search: '/api/search',
    schemes: '/api/schemes',
    schemeById: (id: string) => `/api/schemes/${encodeURIComponent(id)}`,
    similarSchemes: (id: string) => `/api/schemes/${encodeURIComponent(id)}/similar`,
    eligibilityCheck: '/api/eligibility/check',
    evaluation: '/api/evaluation',
  },
} as const;

export function isBackendConfigured(): boolean {
  return Boolean(API_CONFIG.baseUrl);
}

/**
 * Mock data is strictly separated and DISABLED by default in production.
 * - If NEXT_PUBLIC_API_BASE_URL is set, live FastAPI is always used.
 * - In production (NODE_ENV === 'production'), mock data is disabled unless NEXT_PUBLIC_USE_MOCK_DATA === 'true'.
 * - In local development/preview without a backend URL, mock data is enabled unless NEXT_PUBLIC_USE_MOCK_DATA === 'false'.
 */
export function isMockDataEnabled(): boolean {
  if (isBackendConfigured()) {
    return false;
  }

  const explicitFlag = process.env.NEXT_PUBLIC_USE_MOCK_DATA;
  if (process.env.NODE_ENV === 'production') {
    return explicitFlag === 'true';
  }

  return explicitFlag !== 'false';
}
