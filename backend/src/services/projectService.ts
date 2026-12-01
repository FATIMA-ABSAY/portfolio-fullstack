/**
 * Project Service
 *
 * Business logic layer for portfolio project management.
 * Orchestrates project CRUD operations and technology associations.
 * Called by projectController — does not interact with HTTP directly.
 */

// TODO: Implement project CRUD logic
// Uses projectRepository for database operations

export const projectService = {
  getAll: async () => {
    throw new Error('Not implemented yet');
  },
  getById: async (_id: string) => {
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    throw new Error('Not implemented yet');
  },
};
