/**
 * Route Path Constants
 *
 * Centralized route path definitions used by React Router and navigation.
 * Prevents hardcoded strings scattered across components.
 * Import ROUTES wherever you need to link or navigate programmatically.
 */

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SKILLS: '/skills',
  PROJECTS: '/projects',
  EXPERIENCE: '/experience',
  CERTIFICATES: '/certificates',
  CONTACT: '/contact',
  ADMIN: {
    LOGIN: '/admin/login',
    DASHBOARD: '/admin/dashboard',
    PROJECTS: '/admin/projects',
    SKILLS: '/admin/skills',
    CERTIFICATES: '/admin/certificates',
    EXPERIENCE: '/admin/experience',
    EDUCATION: '/admin/education',
    IMAGES: '/admin/images',
    CV: '/admin/cv',
    CONTACTS: '/admin/contacts',
  },
} as const;
