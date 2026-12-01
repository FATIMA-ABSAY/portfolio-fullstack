/**
 * Database Configuration
 *
 * Initializes and exports the Prisma Client singleton.
 * Ensures a single database connection instance across the application.
 * Used by repositories to perform database operations.
 */

import { PrismaClient } from '@prisma/client';
import { env } from './env';

/** Global Prisma Client instance */
export const prisma = new PrismaClient({
  log: env.nodeEnv === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
});

/**
 * Gracefully disconnects Prisma on application shutdown.
 */
export const disconnectDatabase = async (): Promise<void> => {
  await prisma.$disconnect();
};
