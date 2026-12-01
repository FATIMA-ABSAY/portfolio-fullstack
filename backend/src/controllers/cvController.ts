/**
 * CV Upload Controller
 *
 * Handles CV/resume file upload and retrieval for the admin user.
 * Uses Multer for PDF file upload. Stores file path on User model.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const uploadCV = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getCV = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteCV = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
