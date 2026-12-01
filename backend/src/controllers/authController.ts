/**
 * Authentication Controller
 *
 * Handles admin login, logout, and token refresh endpoints.
 * Delegates credential verification to authService.
 * Returns JWT tokens for authenticated admin sessions.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { authService } from '../services/authService';
import { validateLogin } from '../validators/authValidator';

export const login = asyncHandler(async (req: Request, res: Response) => {
  const validation = validateLogin(req.body);

  if (!validation.valid) {
    throw new ApiError(400, 'Validation failed', validation.errors);
  }

  const { email, password } = req.body as { email: string; password: string };

  const result = await authService.login(email.trim(), password);

  res.status(200).json({
    success: true,
    message: 'Admin login successful',
    data: result,
  });
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  throw new Error('Not implemented yet');
});

export const refreshToken = asyncHandler(async (_req: Request, res: Response) => {
  throw new Error('Not implemented yet');
});

export const getProfile = asyncHandler(async (_req: Request, res: Response) => {
  throw new Error('Not implemented yet');
});
