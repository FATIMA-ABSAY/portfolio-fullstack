/**
 * Shared TypeScript Types
 *
 * Common interfaces and types used across the frontend application.
 * Domain-specific types should live in their respective feature folders.
 */

/** Standard API response shape from the backend */
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  /** Whether an email notification was successfully delivered (contact submissions) */
  emailSent?: boolean;
}

/** Authenticated admin user profile */
export interface User {
  id: string;
  email: string;
  role: string;
}

/** Navigation link item used in Navbar and Footer */
export interface NavLink {
  label: string;
  path: string;
}

/** Generic paginated list response */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
