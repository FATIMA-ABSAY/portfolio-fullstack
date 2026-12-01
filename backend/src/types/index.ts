/**
 * Shared Backend Types
 *
 * Common TypeScript interfaces and types used across the backend.
 * Re-exports domain-specific types for convenient importing.
 */

/** Standard API success response shape */
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  /** Whether an email notification was successfully delivered (contact submissions) */
  emailSent?: boolean;
}

/** Standard paginated response shape */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/** Validation result returned by validator functions */
export interface ValidationResult {
  valid: boolean;
  errors?: string[];
}
