/**
 * Education Repository
 *
 * Data access layer for Education model database operations.
 * Encapsulates all Prisma queries related to education entries.
 * Used exclusively by educationService.
 */

export const educationRepository = {
  findAll: async () => {
    // TODO: return prisma.education.findMany({ orderBy: { startDate: 'desc' } })
    throw new Error('Not implemented yet');
  },
  findById: async (_id: string) => {
    // TODO: return prisma.education.findUnique({ where: { id } })
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return prisma.education.create({ data })
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return prisma.education.update({ where: { id }, data })
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return prisma.education.delete({ where: { id } })
    throw new Error('Not implemented yet');
  },
};
