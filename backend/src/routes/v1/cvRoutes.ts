/**
 * CV Upload Routes
 *
 * Defines API endpoints for CV/resume file management.
 * Admin (protected): upload, retrieve, and delete CV file.
 */

import { Router } from 'express';
import * as cvController from '../../controllers/cvController';
import { authMiddleware } from '../../middlewares/authMiddleware';
import { uploadSingle } from '../../middlewares/uploadMiddleware';

const router = Router();

router.post('/', authMiddleware, uploadSingle, cvController.uploadCV);
router.get('/', authMiddleware, cvController.getCV);
router.delete('/', authMiddleware, cvController.deleteCV);

export default router;
