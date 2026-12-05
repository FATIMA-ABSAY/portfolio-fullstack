/**
 * Main Routes Index
 *
 * Top-level router that mounts versioned API routes.
 * Currently supports /api/v1. Future versions can be added here.
 */

import { Router } from 'express';
import v1Routes from './v1';
import { env } from '../config/env';

const router = Router();

router.use(`/api/${env.apiVersion}`, v1Routes);

/** Health check endpoint for monitoring and Docker healthchecks */
router.get(`/api/${env.apiVersion}/health`, (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
