/**
 * Skill Controller
 *
 * Handles CRUD operations for skills and skill categories.
 * Public routes: list skills grouped by category.
 * Admin routes: manage skills and categories.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getAllSkills = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getSkillById = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const createSkill = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const updateSkill = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteSkill = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getAllCategories = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const createCategory = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
