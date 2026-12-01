/**
 * Authentication Middleware
 *
 * Protects admin routes by verifying JWT tokens in the Authorization header.
 * Attaches decoded user payload to req.user on successful verification.
 * Returns 401 Unauthorized if token is missing or invalid.
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';

/** JWT payload shape attached to authenticated requests */
export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}

export const authMiddleware = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    throw new ApiError(401, 'Access denied. No token provided.');
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;
    req.user = decoded;
    next();
  } catch {
    throw new ApiError(401, 'Invalid or expired token.');
  }
};
