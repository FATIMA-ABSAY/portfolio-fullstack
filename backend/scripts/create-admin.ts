/**
 * Create Admin Script
 *
 * One-time script to create the first admin user in the portfolio database.
 * The password is hashed with bcrypt before being persisted.
 * Reads configuration from environment variables — never stores plain text passwords.
 */

import bcrypt from 'bcryptjs';
import { userRepository } from '../src/repositories/userRepository';
import { logger } from '../src/utils/logger';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_FULL_NAME = process.env.ADMIN_FULL_NAME || 'Admin';
const ADMIN_TITLE = process.env.ADMIN_TITLE || 'Administrator';

const SALT_ROUNDS = 12;

async function main(): Promise<void> {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    logger.error('ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required.');
    process.exit(1);
  }

  const existingAdmin = await userRepository.findByEmail(ADMIN_EMAIL);

  if (existingAdmin) {
    logger.info(`Admin with email ${ADMIN_EMAIL} already exists — nothing to do.`);
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, SALT_ROUNDS);

  const admin = await userRepository.create({
    email: ADMIN_EMAIL,
    password: passwordHash,
    fullName: ADMIN_FULL_NAME,
    title: ADMIN_TITLE,
    role: 'ADMIN',
  });

  logger.info(`Admin user created successfully: ${admin.email}`);
}

main()
  .catch((error) => {
    logger.error(`Failed to create admin user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    process.exit(1);
  })
  .finally(async () => {
    process.exit(0);
  });
