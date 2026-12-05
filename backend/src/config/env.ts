/**
 * Environment Configuration
 *
 * Loads and validates environment variables from .env file.
 * Centralizes all configuration values used across the backend.
 * Throws an error at startup if required variables are missing.
 */

import dotenv from 'dotenv';

dotenv.config();

if ((process.env.NODE_ENV || 'development') === 'production') {
  const jwtSecret = (process.env.JWT_SECRET || '').trim();

  if (
    jwtSecret === '' ||
    jwtSecret === 'dev-secret-change-me' ||
    jwtSecret === 'change-me' ||
    jwtSecret === 'change-me-to-a-long-random-secret'
  ) {
    throw new Error(
      'JWT_SECRET is required in production. Set the JWT_SECRET environment variable to a strong, randomly generated secret before starting the server.',
    );
  }
}

export const env = {
  /** Node environment: development | production | test */
  nodeEnv: process.env.NODE_ENV || 'development',

  /** Server port number */
  port: parseInt(process.env.PORT || '5000', 10),

  /** API version prefix (e.g. v1) */
  apiVersion: process.env.API_VERSION || 'v1',

  /** PostgreSQL connection string for Prisma */
  databaseUrl: process.env.DATABASE_URL || '',

  /** Secret key for signing JWT tokens */
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',

  /** JWT token expiration duration */
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',

  /** Allowed CORS origin (frontend URL) */
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',

  /** Directory path for uploaded files */
  uploadDir: process.env.UPLOAD_DIR || 'uploads',

  /** Maximum upload file size in bytes (default 5MB) */
  uploadMaxSize: parseInt(process.env.UPLOAD_MAX_SIZE || '5242880', 10),

  /** Resend API key used for sending contact notification emails */
  resendApiKey: process.env.RESEND_API_KEY || '',

  /** Default sender address for outgoing Resend emails */
  resendFrom: process.env.RESEND_FROM_EMAIL || 'Portfolio <noreply@resend.dev>',

  /** Recipient address for contact notification emails */
  contactEmail: process.env.CONTACT_EMAIL || 'contact@localhost',

  /** Admin dashboard URL included in notification emails */
  adminDashboardUrl: process.env.ADMIN_DASHBOARD_URL || 'http://localhost:5173/admin/contacts',
} as const;
