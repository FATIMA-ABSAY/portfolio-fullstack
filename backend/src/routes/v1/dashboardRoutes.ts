/**
 * Dashboard Routes
 *
 * Defines API endpoints for admin dashboard overview.
 * Protected route — requires authentication.
 */

import { Router } from 'express';
import * as dashboardController from '../../controllers/dashboardController';
import { authMiddleware } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/stats', authMiddleware, dashboardController.getDashboardStats);

export default router;
