/**
 * Async Handler Utility
 *
 * Wraps async route handlers to automatically catch rejected promises.
 * Forwards errors to Express error handling middleware via next().
 * Eliminates try/catch boilerplate in every controller method.
 */

import { Request, Response, NextFunction, RequestHandler } from 'express';

type AsyncRequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;

export const asyncHandler =
  (fn: AsyncRequestHandler): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
