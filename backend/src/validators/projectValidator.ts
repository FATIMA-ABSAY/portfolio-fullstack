/**
 * Project Validators
 *
 * Validation functions for project create/update request payloads.
 * Used by validateMiddleware before reaching projectController.
 */

import { ValidationResult } from '../types';

export const validateCreateProject = (data: unknown): ValidationResult => {
  // TODO: Validate title, description, and optional URLs
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Request body is required'] };
  }
  return { valid: true };
};

export const validateUpdateProject = (data: unknown): ValidationResult => {
  // TODO: Validate partial project fields
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Request body is required'] };
  }
  return { valid: true };
};
