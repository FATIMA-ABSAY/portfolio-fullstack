/**
 * Certificate Controller
 *
 * Handles CRUD operations for professional certificates.
 * Public routes: list certificates. Admin routes: manage certificates.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { notImplemented } from '../utils/notImplemented';

export const getAllCertificates = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const getCertificateById = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const createCertificate = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const updateCertificate = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});

export const deleteCertificate = asyncHandler(async (_req: Request, res: Response) => {
  notImplemented(res);
});
