/**
 * API Endpoint Constants
 *
 * Centralized API endpoint paths relative to the base URL.
 * Used by service files to construct API request URLs.
 * Keeps endpoint strings in one place for easy maintenance.
 */

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
  },
  PROJECTS: '/projects',
  SKILLS: '/skills',
  CATEGORIES: '/skills/categories',
  CERTIFICATES: '/certificates',
  EXPERIENCES: '/experiences',
  EDUCATIONS: '/educations',
  IMAGES: '/images',
  CONTACTS: '/contacts',
  CV: '/cv',
  DASHBOARD: {
    STATS: '/dashboard/stats',
  },
} as const;
