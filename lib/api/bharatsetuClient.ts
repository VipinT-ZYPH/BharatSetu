import { API_CONFIG, isFastApiConfigured } from './config';
import {
  runPreviewEligibilityCheck,
  runPreviewEvaluationMetrics,
  runPreviewSchemeBySlug,
  runPreviewSchemesList,
  runPreviewSearch,
} from './previewEngine';
import {
  EligibilityProfile,
  EligibilityResponse,
  EvaluationMetrics,
  Scheme,
  SchemeCategory,
  SearchRequest,
  SearchResponse,
} from './types';

async function fetchFromFastApi<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`FastAPI backend responded with status ${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export const bharatsetuApi = {
  /**
   * Semantic multilingual search powered in production by Python FastAPI + BharatGen Param 2 Embedding.
   * When NEXT_PUBLIC_API_BASE_URL is configured, all queries go directly to FastAPI with zero mock data.
   */
  async searchSchemes(request: SearchRequest): Promise<SearchResponse> {
    if (isFastApiConfigured()) {
      return fetchFromFastApi<SearchResponse>(API_CONFIG.endpoints.search, {
        method: 'POST',
        body: JSON.stringify(request),
      });
    }

    return runPreviewSearch(request);
  },

  async listSchemes(filters?: {
    category?: SchemeCategory | 'All';
    state?: string;
    featuredOnly?: boolean;
  }): Promise<Scheme[]> {
    if (isFastApiConfigured()) {
      const params = new URLSearchParams();
      if (filters?.category && filters.category !== 'All') {
        params.set('category', filters.category);
      }
      if (filters?.state && filters.state !== 'All' && filters.state !== 'All India') {
        params.set('state', filters.state);
      }
      if (filters?.featuredOnly) {
        params.set('featured', 'true');
      }
      const query = params.toString();
      return fetchFromFastApi<Scheme[]>(
        `${API_CONFIG.endpoints.schemes}${query ? `?${query}` : ''}`
      );
    }

    return runPreviewSchemesList(filters);
  },

  async getSchemeBySlug(slug: string): Promise<Scheme | null> {
    if (isFastApiConfigured()) {
      try {
        return await fetchFromFastApi<Scheme>(API_CONFIG.endpoints.schemeBySlug(slug));
      } catch {
        return null;
      }
    }

    return runPreviewSchemeBySlug(slug);
  },

  async checkEligibility(profile: EligibilityProfile): Promise<EligibilityResponse> {
    if (isFastApiConfigured()) {
      return fetchFromFastApi<EligibilityResponse>(API_CONFIG.endpoints.eligibilityCheck, {
        method: 'POST',
        body: JSON.stringify(profile),
      });
    }

    return runPreviewEligibilityCheck(profile);
  },

  async getEvaluationMetrics(): Promise<EvaluationMetrics> {
    if (isFastApiConfigured()) {
      return fetchFromFastApi<EvaluationMetrics>(API_CONFIG.endpoints.evaluationMetrics);
    }

    return runPreviewEvaluationMetrics();
  },
};
