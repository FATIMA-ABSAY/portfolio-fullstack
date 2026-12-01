/**
 * Skill Validators
 *
 * Validation functions for skill and category request payloads.
 * Used by validateMiddleware before reaching skillController.
 */

import { ValidationResult } from '../types';

export const validateCreateSkill = (data: unknown): ValidationResult => {
  // TODO: Validate name, level, and categoryId
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Request body is required'] };
  }
  return { valid: true };
};

export const validateCreateCategory = (data: unknown): ValidationResult => {
  // TODO: Validate category name
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Request body is required'] };
  }
  return { valid: true };
};
