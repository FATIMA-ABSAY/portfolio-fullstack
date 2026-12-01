/**
 * Validation Middleware
 *
 * Factory function that creates Express middleware for request validation.
 * Validates req.body, req.params, or req.query against a validator function.
 * Returns 400 Bad Request with error details if validation fails.
 */

import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';

type ValidationTarget = 'body' | 'params' | 'query';

type ValidatorFn = (data: unknown) => { valid: boolean; errors?: string[] };

/**
 * Creates a validation middleware for the specified request target.
 * @param validator - Function that validates data and returns result
 * @param target - Which part of the request to validate (default: body)
 */
export const validate =
  (validator: ValidatorFn, target: ValidationTarget = 'body') =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const data = req[target];
    const result = validator(data);

    if (!result.valid) {
      throw new ApiError(400, 'Validation failed', result.errors);
    }

    next();
  };
