/**
 * Image Controller
 *
 * Handles CRUD operations for image assets and file uploads.
 * Admin routes: upload, list, update, and delete images.
 * Uses Multer middleware for multipart file handling.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getAllImages = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getImageById = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const uploadImage = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const updateImage = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteImage = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
