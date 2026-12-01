/**
 * Skill Service
 *
 * Business logic layer for skills and categories management.
 * Handles skill CRUD and category grouping logic.
 * Called by skillController — does not interact with HTTP directly.
 */

// TODO: Implement skill and category CRUD logic
// Uses skillRepository for database operations

export const skillService = {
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
  getAllCategories: async () => {
    throw new Error('Not implemented yet');
  },
  createCategory: async (_data: unknown) => {
    throw new Error('Not implemented yet');
  },
};
