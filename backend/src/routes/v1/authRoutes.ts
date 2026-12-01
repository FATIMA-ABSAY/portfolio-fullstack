/**
 * Authentication Routes
 *
 * Defines API endpoints for admin authentication.
 * POST /login — authenticate admin and receive JWT
 * POST /logout — invalidate session
 * POST /refresh — refresh JWT token
 * GET /profile — get authenticated admin profile
 */

import { Router } from 'express';
import * as authController from '../../controllers/authController';
import { authMiddleware } from '../../middlewares/authMiddleware';
import { validate } from '../../middlewares/validateMiddleware';
import { validateLogin } from '../../validators/authValidator';

const router = Router();

router.post('/login', validate(validateLogin), authController.login);
router.post('/logout', authMiddleware, authController.logout);
router.post('/refresh', authController.refreshToken);
router.get('/profile', authMiddleware, authController.getProfile);

export default router;
