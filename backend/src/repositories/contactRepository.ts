/**
 * Contact Repository
 *
 * Data access layer for Contact model database operations.
 * Encapsulates all Prisma queries related to contact submissions.
 * Used exclusively by contactService.
 */

import { prisma } from '../config/database';

export interface ContactCreateData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const contactRepository = {
  create: async (data: ContactCreateData) => {
    return prisma.contact.create({ data });
  },

  findAll: async () => {
    return prisma.contact.findMany({ orderBy: { createdAt: 'desc' } });
  },

  findById: async (id: string) => {
    return prisma.contact.findUnique({ where: { id } });
  },

  markAsRead: async (id: string) => {
    return prisma.contact.update({ where: { id }, data: { read: true } });
  },

  delete: async (id: string) => {
    return prisma.contact.delete({ where: { id } });
  },
};
