/**
 * Server Entry Point
 *
 * Starts the Express HTTP server and connects to the database.
 * Handles graceful shutdown on SIGTERM and SIGINT signals.
 * This is the main file executed to run the backend application.
 */

import app from './app';
import { env } from './config/env';
import { disconnectDatabase } from './config/database';
import { logger } from './utils/logger';

const server = app.listen(env.port, () => {
  logger.info(`Server running on port ${env.port} [${env.nodeEnv}]`);
  logger.info(`API available at http://localhost:${env.port}/api/${env.apiVersion}`);
});

/** Graceful shutdown handler */
const shutdown = async (signal: string) => {
  logger.info(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    await disconnectDatabase();
    logger.info('Server closed. Database disconnected.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
