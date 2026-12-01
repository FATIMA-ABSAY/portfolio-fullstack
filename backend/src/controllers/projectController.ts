/**
 * Project Controller
 *
 * Handles CRUD operations for portfolio projects.
 * Public routes: list and detail. Admin routes: create, update, delete.
 * Delegates business logic to projectService.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getAllProjects = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getProjectById = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const createProject = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const updateProject = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteProject = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
