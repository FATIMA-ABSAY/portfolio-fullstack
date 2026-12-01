/**
 * Certificate Routes
 *
 * Defines API endpoints for certificate management.
 * Public: GET / — list all, GET /:id — get one
 * Admin (protected): POST, PUT /:id, DELETE /:id
 */

import { Router } from 'express';
import * as certificateController from '../../controllers/certificateController';
import { authMiddleware } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/', certificateController.getAllCertificates);
router.get('/:id', certificateController.getCertificateById);
router.post('/', authMiddleware, certificateController.createCertificate);
router.put('/:id', authMiddleware, certificateController.updateCertificate);
router.delete('/:id', authMiddleware, certificateController.deleteCertificate);

export default router;
