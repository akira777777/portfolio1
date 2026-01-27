/**
 * API Error Handler - Centralized error handling for API operations
 * Provides proper error recovery, user feedback, and logging
 */

export interface ApiErrorResponse {
  status: number;
  message: string;
  code: string;
  retryable: boolean;
  delayMs?: number;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    public retryable: boolean,
    message: string,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Parse error from API response and determine if it's retryable
 */
export function parseApiError(error: unknown): ApiErrorResponse {
  const baseError = {
    retryable: false,
    message: 'Unknown error occurred',
    code: 'UNKNOWN_ERROR'
  };

  if (error instanceof ApiError) {
    return {
      status: error.status,
      message: error.message,
      code: error.code,
      retryable: error.retryable
    };
  }

  if (error instanceof Error) {
    const status = (error as any)?.status || 500;
    const retryable = [429, 500, 502, 503, 504].includes(status);
    
    return {
      status,
      message: error.message || baseError.message,
      code: (error as any)?.code || 'ERROR',
      retryable
    };
  }

  return { status: 500, ...baseError };
}

/**
 * User-friendly error messages
 */
export function getUserFriendlyErrorMessage(error: ApiErrorResponse): string {
  const messages: Record<string, string> = {
    'GEMINI_API_KEY_MISSING': 'API key not configured. Please set GEMINI_API_KEY environment variable.',
    'VALIDATION_ERROR': 'Invalid input provided. Please check your input and try again.',
    'RATE_LIMIT': 'Too many requests. Please wait a moment and try again.',
    'SERVER_ERROR': 'Server error occurred. Please try again later.',
    'TIMEOUT': 'Request timeout. Please check your connection and try again.',
    'INVALID_INPUT': 'Input exceeds maximum allowed length.',
    'NO_IMAGE_GENERATED': 'Failed to generate image. Please try with a different prompt.'
  };

  return messages[error.code] || error.message;
}

/**
 * Determine retry delay based on error status
 */
export function getRetryDelay(attempt: number, status?: number): number {
  const baseDelay = 1000; // 1 second
  const maxDelay = 10000; // 10 seconds
  
  // Rate limit - use longer delays
  if (status === 429) {
    return Math.min(baseDelay * Math.pow(2, attempt + 1), maxDelay);
  }
  
  // Server error - use exponential backoff
  return Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
}
