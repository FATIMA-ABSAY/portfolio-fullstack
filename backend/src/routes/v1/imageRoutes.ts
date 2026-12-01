/**
 * Image Routes
 *
 * Defines API endpoints for image upload and management.
 * Admin (protected): all routes require authentication.
 * Uses Multer middleware for file upload on POST.
 */

import { Router } from 'express';
import * as imageController from '../../controllers/imageController';
import { authMiddleware } from '../../middlewares/authMiddleware';
import { uploadSingle } from '../../middlewares/uploadMiddleware';

const router = Router();

router.get('/', authMiddleware, imageController.getAllImages);
router.get('/:id', authMiddleware, imageController.getImageById);
router.post('/', authMiddleware, uploadSingle, imageController.uploadImage);
router.put('/:id', authMiddleware, imageController.updateImage);
router.delete('/:id', authMiddleware, imageController.deleteImage);

export default router;
