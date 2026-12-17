export const API_CONFIG = {
  baseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, ''),
  timeoutMs: Number(process.env.NEXT_PUBLIC_API_TIMEOUT_MS || 45000),
  // Param 2 searches can outlast routine API calls, so keep their timeout separate.
  searchTimeoutMs: 150000,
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
 * Mock data is limited to local development and disabled in production.
 * - If NEXT_PUBLIC_API_BASE_URL is set, live FastAPI is always used.
 * - In production (NODE_ENV === 'production'), mock data is always disabled.
 * - In local development without a backend URL, mock data is enabled unless NEXT_PUBLIC_USE_MOCK_DATA === 'false'.
 */
export function isMockDataEnabled(): boolean {
  if (isBackendConfigured()) {
    return false;
  }

  if (process.env.NODE_ENV === 'production') {
    return false;
  }

  return process.env.NEXT_PUBLIC_USE_MOCK_DATA !== 'false';
}
