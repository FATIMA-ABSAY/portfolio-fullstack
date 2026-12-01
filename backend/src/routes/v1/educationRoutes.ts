/**
 * Education Routes
 *
 * Defines API endpoints for education management.
 * Public: GET / — list all, GET /:id — get one
 * Admin (protected): POST, PUT /:id, DELETE /:id
 */

import { Router } from 'express';
import * as educationController from '../../controllers/educationController';
import { authMiddleware } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/', educationController.getAllEducations);
router.get('/:id', educationController.getEducationById);
router.post('/', authMiddleware, educationController.createEducation);
router.put('/:id', authMiddleware, educationController.updateEducation);
router.delete('/:id', authMiddleware, educationController.deleteEducation);

export default router;
