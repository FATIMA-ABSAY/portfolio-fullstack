/**
 * Experience Routes
 *
 * Defines API endpoints for work experience management.
 * Public: GET / — list all, GET /:id — get one
 * Admin (protected): POST, PUT /:id, DELETE /:id
 */

import { Router } from 'express';
import * as experienceController from '../../controllers/experienceController';
import { authMiddleware } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/', experienceController.getAllExperiences);
router.get('/:id', experienceController.getExperienceById);
router.post('/', authMiddleware, experienceController.createExperience);
router.put('/:id', authMiddleware, experienceController.updateExperience);
router.delete('/:id', authMiddleware, experienceController.deleteExperience);

export default router;
