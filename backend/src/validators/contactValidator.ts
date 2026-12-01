/**
 * Contact Validators
 *
 * Validation functions for contact form submission payloads.
 * Used by validateMiddleware before reaching contactController.
 */

import { ValidationResult } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

export const validateContactSubmission = (data: unknown): ValidationResult => {
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Request body is required'] };
  }

  const { name, email, subject, message } = data as Record<string, unknown>;
  const errors: string[] = [];

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedSubject = typeof subject === 'string' ? subject.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (trimmedName.length < 2 || trimmedName.length > MAX_NAME_LENGTH) {
    errors.push(`Name is required and must be between 2 and ${MAX_NAME_LENGTH} characters long.`);
  }

  if (
    trimmedEmail.length < 6 ||
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_REGEX.test(trimmedEmail)
  ) {
    errors.push('A valid email address is required.');
  }

  if (trimmedSubject.length < 3 || trimmedSubject.length > MAX_SUBJECT_LENGTH) {
    errors.push(
      `Subject is required and must be between 3 and ${MAX_SUBJECT_LENGTH} characters long.`,
    );
  }

  if (trimmedMessage.length < 10 || trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.push(`Message must be between 10 and ${MAX_MESSAGE_LENGTH} characters long.`);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
};
