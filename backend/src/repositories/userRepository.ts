/**
 * User Repository
 *
 * Data access layer for User model database operations.
 * Encapsulates all Prisma queries related to admin users.
 * Used exclusively by authService and cvService.
 */

import { prisma } from '../config/database';

export const userRepository = {
  findByEmail: async (email: string) => {
    return prisma.user.findUnique({ where: { email } });
  },

  findById: async (id: string) => {
    return prisma.user.findUnique({ where: { id } });
  },

  create: async (data: {
    email: string;
    password: string;
    fullName: string;
    title: string;
    role?: 'ADMIN';
  }) => {
    return prisma.user.create({ data });
  },

  updateCvUrl: async (_id: string, _cvUrl: string | null) => {
    // TODO: return prisma.user.update({ where: { id }, data: { cvUrl } })
    throw new Error('Not implemented yet');
  },
};
