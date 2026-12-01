/**
 * Contact Routes
 *
 * Defines API endpoints for contact form submissions.
 * Public: POST / — submit contact form (rate limited)
 * Admin (protected): GET / — list all, GET /:id — retrieve single,
 *                    PATCH /:id/read — mark as read, DELETE /:id — delete
 */

import { Router } from 'express';
import * as contactController from '../../controllers/contactController';
import { authMiddleware } from '../../middlewares/authMiddleware';
import { validate } from '../../middlewares/validateMiddleware';
import { contactRateLimiter } from '../../middlewares/rateLimiter';
import { validateContactSubmission } from '../../validators/contactValidator';

const router = Router();

router.post(
  '/',
  contactRateLimiter,
  validate(validateContactSubmission),
  contactController.submitContact,
);
router.get('/', authMiddleware, contactController.getAllContacts);
router.get('/:id', authMiddleware, contactController.getContact);
router.patch('/:id/read', authMiddleware, contactController.markContactAsRead);
router.delete('/:id', authMiddleware, contactController.deleteContact);

export default router;
