/**
 * Project Routes
 *
 * Defines API endpoints for portfolio project management.
 * Public: GET / — list all, GET /:id — get one
 * Admin (protected): POST, PUT /:id, DELETE /:id
 */

import { Router } from 'express';
import * as projectController from '../../controllers/projectController';
import { authMiddleware } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/', projectController.getAllProjects);
router.get('/:id', projectController.getProjectById);
router.post('/', authMiddleware, projectController.createProject);
router.put('/:id', authMiddleware, projectController.updateProject);
router.delete('/:id', authMiddleware, projectController.deleteProject);

export default router;
