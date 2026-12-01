/**
 * Authentication Service
 *
 * Business logic layer for admin authentication.
 * Handles password verification and JWT generation.
 * Called by authController — does not interact with HTTP directly.
 */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { userRepository } from '../repositories/userRepository';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';

export const authService = {
  login: async (email: string, password: string) => {
    const user = await userRepository.findByEmail(email);

    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
    });

    logger.info(`Admin login successful: ${user.email}`);

    return { user: { id: user.id, email: user.email, role: user.role }, token };
  },

  logout: async (_userId: string) => {
    throw new Error('Not implemented yet');
  },

  refreshToken: async (_token: string) => {
    throw new Error('Not implemented yet');
  },

  getProfile: async (_userId: string) => {
    throw new Error('Not implemented yet');
  },
};
