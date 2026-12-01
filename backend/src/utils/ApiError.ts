/**
 * API Error Class
 *
 * Custom error class for handling application-specific HTTP errors.
 * Carries an HTTP status code and optional error details.
 * Thrown by services and caught by the global error handler middleware.
 */

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.name = 'ApiError';
  }
}
