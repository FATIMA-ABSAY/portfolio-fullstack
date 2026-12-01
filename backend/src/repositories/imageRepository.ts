/**
 * Image Repository
 *
 * Data access layer for Image model database operations.
 * Encapsulates all Prisma queries related to image assets.
 * Used exclusively by imageService.
 */

export const imageRepository = {
  findAll: async () => {
    // TODO: return prisma.image.findMany()
    throw new Error('Not implemented yet');
  },
  findById: async (_id: string) => {
    // TODO: return prisma.image.findUnique({ where: { id } })
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return prisma.image.create({ data })
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return prisma.image.update({ where: { id }, data })
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return prisma.image.delete({ where: { id } })
    throw new Error('Not implemented yet');
  },
};
