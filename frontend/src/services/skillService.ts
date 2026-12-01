/**
 * Skill Service
 *
 * Frontend service for skills and categories API calls.
 * Used by Skills page and admin skill management feature.
 */

export const skillService = {
  getAll: async () => {
    // TODO: return api.get(API_ENDPOINTS.SKILLS);
    throw new Error('Not implemented yet');
  },
  getCategories: async () => {
    // TODO: return api.get(API_ENDPOINTS.CATEGORIES);
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return api.post(API_ENDPOINTS.SKILLS, data);
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return api.put(`${API_ENDPOINTS.SKILLS}/${id}`, data);
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return api.delete(`${API_ENDPOINTS.SKILLS}/${id}`);
    throw new Error('Not implemented yet');
  },
};
