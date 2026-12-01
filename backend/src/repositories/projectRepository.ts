/**
 * Project Repository
 *
 * Data access layer for Project model database operations.
 * Encapsulates all Prisma queries related to portfolio projects.
 * Used exclusively by projectService.
 */

export const projectRepository = {
  findAll: async () => {
    // TODO: return prisma.project.findMany({ include: { technologies: true, images: true } })
    throw new Error('Not implemented yet');
  },
  findById: async (_id: string) => {
    // TODO: return prisma.project.findUnique({ where: { id }, include: { ... } })
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return prisma.project.create({ data })
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return prisma.project.update({ where: { id }, data })
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return prisma.project.delete({ where: { id } })
    throw new Error('Not implemented yet');
  },
};
