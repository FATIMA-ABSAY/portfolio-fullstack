/**
 * Express Type Extensions
 *
 * Extends Express Request interface with custom properties
 * added by middleware (e.g. authenticated user, uploaded file).
 */

import { JwtPayload } from '../middlewares/authMiddleware';

declare global {
  namespace Express {
    interface Request {
      /** Decoded JWT payload set by authMiddleware */
      user?: JwtPayload;
    }
  }
}

export {};
