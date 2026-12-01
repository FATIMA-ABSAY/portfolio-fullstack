/**
 * Experience Repository
 *
 * Data access layer for Experience model database operations.
 * Encapsulates all Prisma queries related to work experiences.
 * Used exclusively by experienceService.
 */

export const experienceRepository = {
  findAll: async () => {
    // TODO: return prisma.experience.findMany({ orderBy: { startDate: 'desc' } })
    throw new Error('Not implemented yet');
  },
  findById: async (_id: string) => {
    // TODO: return prisma.experience.findUnique({ where: { id } })
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return prisma.experience.create({ data })
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return prisma.experience.update({ where: { id }, data })
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return prisma.experience.delete({ where: { id } })
    throw new Error('Not implemented yet');
  },
};
