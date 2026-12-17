import { API_CONFIG, isBackendConfigured, isMockDataEnabled } from './config';
import { BharatSetuApiError } from './errors';
import {
  runMockEligibilityCheck,
  runMockEvaluationMetrics,
  runMockSchemeById,
  runMockSchemesList,
  runMockSearch,
  runMockSimilarSchemes,
} from './mockEngine';
import {
  EligibilityApiResponse,
  EligibilityProfile,
  EvaluationApiResponse,
  LanguageCode,
  Scheme,
  SchemeDetailApiResponse,
  SchemesFilterParams,
  SchemesListApiResponse,
  SearchApiResponse,
  SearchRequest,
  SimilarSchemesApiResponse,
} from './types';

async function requestFastApi<T>(
  endpoint: string,
  options?: RequestInit,
  timeoutMs = API_CONFIG.timeoutMs
): Promise<T> {
  if (!isBackendConfigured()) {
    throw new BharatSetuApiError({
      message:
        'Backend API URL (NEXT_PUBLIC_API_BASE_URL) is not configured. Mock data is disabled in production.',
      status: 503,
      code: 'BACKEND_NOT_CONFIGURED',
      endpoint,
      isNetworkError: true,
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const requestSignal = options?.signal;
  const abortRequest = () => controller.abort();
  if (requestSignal?.aborted) {
    controller.abort();
  } else {
    requestSignal?.addEventListener('abort', abortRequest, { once: true });
  }

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(options?.headers || {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      let detail = `FastAPI backend returned HTTP ${response.status}.`;
      try {
        const body = (await response.json()) as { detail?: string; message?: string };
        if (body.detail) detail = body.detail;
        else if (body.message) detail = body.message;
      } catch {
        // Ignore JSON parse errors on error payloads
      }

      throw new BharatSetuApiError({
        message: detail,
        status: response.status,
        code: response.status === 404 ? 'NOT_FOUND' : 'HTTP_ERROR',
        endpoint,
      });
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof BharatSetuApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new BharatSetuApiError({
        message: `Request to ${endpoint} timed out after ${timeoutMs} ms.`,
        status: 504,
        code: 'TIMEOUT',
        endpoint,
        isNetworkError: true,
      });
    }

    throw new BharatSetuApiError({
      message:
        error instanceof Error
          ? `Unable to reach BharatSetu FastAPI backend: ${error.message}`
          : 'Unable to reach BharatSetu FastAPI backend.',
      status: 503,
      code: 'NETWORK_ERROR',
      endpoint,
      isNetworkError: true,
    });
  } finally {
    clearTimeout(timer);
    requestSignal?.removeEventListener('abort', abortRequest);
  }
}

export const bharatsetuApi = {
  /**
   * POST /api/search
   * Semantic multilingual search powered exclusively by BharatGen Param 2 Embedding on FastAPI.
   */
  async searchSchemes(
    request: SearchRequest,
    signal?: AbortSignal
  ): Promise<SearchApiResponse> {
    if (isMockDataEnabled()) {
      return runMockSearch(request);
    }

    return requestFastApi<SearchApiResponse>(
      API_CONFIG.endpoints.search,
      {
        method: 'POST',
        body: JSON.stringify(request),
        signal,
      },
      API_CONFIG.searchTimeoutMs
    );
  },

  /**
   * GET /api/schemes
   * Lists indexed government schemes with optional category, state, featured, and pagination filters.
   */
  async getSchemes(filters?: SchemesFilterParams): Promise<SchemesListApiResponse> {
    if (isMockDataEnabled()) {
      return runMockSchemesList(filters);
    }

    const params = new URLSearchParams();
    if (filters?.category && filters.category !== 'All') {
      params.set('category', filters.category);
    }
    if (filters?.language) {
      params.set('language', filters.language);
    }
    if (filters?.state && filters.state !== 'All' && filters.state !== 'All India') {
      params.set('state', filters.state);
    }
    if (filters?.featuredOnly) {
      params.set('featured', 'true');
    }
    if (filters?.search?.trim()) {
      params.set('search', filters.search.trim());
    }
    if (filters?.page) {
      params.set('page', String(filters.page));
    }
    if (filters?.pageSize) {
      params.set('page_size', String(filters.pageSize));
    }

    const qs = params.toString();
    const raw = await requestFastApi<SchemesListApiResponse | Scheme[]>(
      `${API_CONFIG.endpoints.schemes}${qs ? `?${qs}` : ''}`
    );

    // Support either wrapped SchemesListApiResponse or raw Scheme[] from FastAPI
    if (Array.isArray(raw)) {
      return {
        total: raw.length,
        page: filters?.page || 1,
        pageSize: filters?.pageSize || raw.length,
        totalPages: 1,
        source: 'fastapi',
        schemes: raw,
      };
    }

    return { ...raw, source: 'fastapi' };
  },

  /**
   * GET /api/schemes/{id}
   * Retrieves complete structured metadata for a single government scheme.
   */
  async getSchemeById(
    id: string,
    language?: LanguageCode
  ): Promise<SchemeDetailApiResponse> {
    if (isMockDataEnabled()) {
      return runMockSchemeById(id);
    }

    const params = new URLSearchParams();
    if (language) params.set('language', language);
    const qs = params.toString();
    const raw = await requestFastApi<SchemeDetailApiResponse | Scheme>(
      `${API_CONFIG.endpoints.schemeById(id)}${qs ? `?${qs}` : ''}`
    );

    if ('scheme' in raw) {
      return { ...raw, source: 'fastapi' };
    }

    return { scheme: raw, source: 'fastapi' };
  },

  /**
   * GET /api/schemes/{id}/similar
   * Retrieves semantically similar schemes computed via BharatGen Param 2 Embedding cosine similarity.
   */
  async getSimilarSchemes(
    id: string,
    limit = 3,
    language: LanguageCode = 'en'
  ): Promise<SimilarSchemesApiResponse> {
    if (isMockDataEnabled()) {
      return runMockSimilarSchemes(id, limit);
    }

    return requestFastApi<SimilarSchemesApiResponse>(
      `${API_CONFIG.endpoints.similarSchemes(id)}?limit=${limit}&language=${encodeURIComponent(language)}`
    );
  },

  /**
   * POST /api/eligibility/check
   * Evaluates citizen demographic profile against indexed scheme eligibility rules.
   */
  async checkEligibility(profile: EligibilityProfile): Promise<EligibilityApiResponse> {
    if (isMockDataEnabled()) {
      return runMockEligibilityCheck(profile);
    }

    return requestFastApi<EligibilityApiResponse>(API_CONFIG.endpoints.eligibilityCheck, {
      method: 'POST',
      body: JSON.stringify(profile),
    });
  },

  /**
   * GET /api/evaluation
   * Fetches retrieval quality, Recall@5, cross-language statistics, and latency metrics.
   */
  async getEvaluationMetrics(): Promise<EvaluationApiResponse> {
    if (isMockDataEnabled()) {
      return runMockEvaluationMetrics();
    }

    return requestFastApi<EvaluationApiResponse>(API_CONFIG.endpoints.evaluation);
  },
};
