/**
 * Skill Routes
 *
 * Defines API endpoints for skills and categories management.
 * Public: GET / — list skills, GET /categories — list categories
 * Admin (protected): POST, PUT /:id, DELETE /:id
 */

import { Router } from 'express';
import * as skillController from '../../controllers/skillController';
import { authMiddleware } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/', skillController.getAllSkills);
router.get('/categories', skillController.getAllCategories);
router.get('/:id', skillController.getSkillById);
router.post('/', authMiddleware, skillController.createSkill);
router.post('/categories', authMiddleware, skillController.createCategory);
router.put('/:id', authMiddleware, skillController.updateSkill);
router.delete('/:id', authMiddleware, skillController.deleteSkill);

export default router;
