export class BharatSetuApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly endpoint: string;
  public readonly isNetworkError: boolean;

  constructor({
    message,
    status = 500,
    code = 'API_ERROR',
    endpoint = '',
    isNetworkError = false,
  }: {
    message: string;
    status?: number;
    code?: string;
    endpoint?: string;
    isNetworkError?: boolean;
  }) {
    super(message);
    this.name = 'BharatSetuApiError';
    this.status = status;
    this.code = code;
    this.endpoint = endpoint;
    this.isNetworkError = isNetworkError;
  }
}

export function normalizeApiError(error: unknown, fallbackMessage: string): {
  message: string;
  code: string;
  status: number;
} {
  if (error instanceof BharatSetuApiError) {
    return {
      message: error.message,
      code: error.code,
      status: error.status,
    };
  }
  if (error instanceof Error) {
    return {
      message: error.message || fallbackMessage,
      code: 'UNEXPECTED_ERROR',
      status: 500,
    };
  }
  return {
    message: fallbackMessage,
    code: 'UNKNOWN_ERROR',
    status: 500,
  };
}
