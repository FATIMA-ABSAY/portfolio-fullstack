/**
 * Education Controller
 *
 * Handles CRUD operations for academic education entries.
 * Public routes: list education. Admin routes: manage education.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getAllEducations = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getEducationById = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const createEducation = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const updateEducation = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteEducation = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
