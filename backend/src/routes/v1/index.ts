/**
 * API v1 Router
 *
 * Aggregates all v1 route modules under the /api/v1 prefix.
 * Each resource has its own route file mounted at a sub-path.
 * This is the main entry point for versioned API routes.
 */

import { Router } from 'express';
import authRoutes from './authRoutes';
import projectRoutes from './projectRoutes';
import skillRoutes from './skillRoutes';
import certificateRoutes from './certificateRoutes';
import experienceRoutes from './experienceRoutes';
import educationRoutes from './educationRoutes';
import imageRoutes from './imageRoutes';
import contactRoutes from './contactRoutes';
import cvRoutes from './cvRoutes';
import dashboardRoutes from './dashboardRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/skills', skillRoutes);
router.use('/certificates', certificateRoutes);
router.use('/experiences', experienceRoutes);
router.use('/educations', educationRoutes);
router.use('/images', imageRoutes);
router.use('/contacts', contactRoutes);
router.use('/cv', cvRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
