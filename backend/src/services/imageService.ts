/**
 * Image Service
 *
 * Business logic layer for image upload and management.
 * Handles file storage and database record creation.
 * Called by imageController — does not interact with HTTP directly.
 */

// TODO: Implement image CRUD and upload logic
// Uses imageRepository for database operations

export const imageService = {
  getAll: async () => {
    throw new Error('Not implemented yet');
  },
  getById: async (_id: string) => {
    throw new Error('Not implemented yet');
  },
  upload: async (_file: Express.Multer.File) => {
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    throw new Error('Not implemented yet');
  },
};
