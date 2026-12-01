/**
 * CV Service
 *
 * Business logic layer for CV/resume file management.
 * Handles PDF upload, storage, and retrieval for admin user.
 * Called by cvController — does not interact with HTTP directly.
 */

// TODO: Implement CV upload, retrieval, and deletion logic
// Uses userRepository for updating cvUrl on User model

export const cvService = {
  upload: async (_userId: string, _file: Express.Multer.File) => {
    throw new Error('Not implemented yet');
  },
  get: async (_userId: string) => {
    throw new Error('Not implemented yet');
  },
  delete: async (_userId: string) => {
    throw new Error('Not implemented yet');
  },
};
