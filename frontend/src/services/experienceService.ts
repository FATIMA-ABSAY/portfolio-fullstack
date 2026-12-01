/**
 * Experience Service
 *
 * Frontend service for work experience API calls.
 * Used by Experience page and admin experience management.
 */

export const experienceService = {
  getAll: async () => {
    // TODO: return api.get(API_ENDPOINTS.EXPERIENCES);
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return api.post(API_ENDPOINTS.EXPERIENCES, data);
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return api.put(`${API_ENDPOINTS.EXPERIENCES}/${id}`, data);
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return api.delete(`${API_ENDPOINTS.EXPERIENCES}/${id}`);
    throw new Error('Not implemented yet');
  },
};
