/**
 * Authentication Validators
 *
 * Validation functions for authentication request payloads.
 * Used by validateMiddleware before reaching authController.
 */

import { ValidationResult } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLogin = (data: unknown): ValidationResult => {
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Request body is required'] };
  }

  const { email, password } = data as Record<string, unknown>;
  const errors: string[] = [];

  const trimmedEmail = typeof email === 'string' ? email.trim() : '';

  if (trimmedEmail.length < 6 || trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.push('A valid email address is required.');
  }

  if (typeof password !== 'string' || password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
};
