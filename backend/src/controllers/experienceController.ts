/**
 * Experience Controller
 *
 * Handles CRUD operations for professional work experience entries.
 * Public routes: list experiences. Admin routes: manage experiences.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getAllExperiences = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getExperienceById = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const createExperience = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const updateExperience = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteExperience = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
