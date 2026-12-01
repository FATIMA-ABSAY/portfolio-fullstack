/**
 * Dashboard Controller
 *
 * Handles admin dashboard statistics and overview data.
 * Aggregates counts from multiple entities for the admin panel.
 * Protected route — requires authentication.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
