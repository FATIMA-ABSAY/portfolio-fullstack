/**
 * Project Service
 *
 * Frontend service for project-related API calls.
 * Used by Projects page and admin project management feature.
 */

export const projectService = {
  getAll: async () => {
    // TODO: return api.get(API_ENDPOINTS.PROJECTS);
    throw new Error('Not implemented yet');
  },
  getById: async (_id: string) => {
    // TODO: return api.get(`${API_ENDPOINTS.PROJECTS}/${id}`);
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return api.post(API_ENDPOINTS.PROJECTS, data);
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return api.put(`${API_ENDPOINTS.PROJECTS}/${id}`, data);
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return api.delete(`${API_ENDPOINTS.PROJECTS}/${id}`);
    throw new Error('Not implemented yet');
  },
};
