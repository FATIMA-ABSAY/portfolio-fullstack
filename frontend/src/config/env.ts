/**
 * Environment Configuration
 *
 * Reads Vite environment variables for API base URL and app settings.
 * All env vars must be prefixed with VITE_ to be exposed to the client.
 * Used by the Axios instance and throughout the frontend application.
 */

export const env = {
  /** Base URL for the backend API (e.g. http://localhost:5000/api/v1) */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',

  /** Application name displayed in the browser tab and navbar */
  appName: import.meta.env.VITE_APP_NAME || 'Portfolio',

  /** Current environment mode */
  mode: import.meta.env.MODE,
} as const;
