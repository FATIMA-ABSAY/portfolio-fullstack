/**
 * Certificate Service
 *
 * Frontend service for certificate-related API calls.
 * Used by Certificates page and admin certificate management.
 */

export const certificateService = {
  getAll: async () => {
    // TODO: return api.get(API_ENDPOINTS.CERTIFICATES);
    throw new Error('Not implemented yet');
  },
  create: async (_data: unknown) => {
    // TODO: return api.post(API_ENDPOINTS.CERTIFICATES, data);
    throw new Error('Not implemented yet');
  },
  update: async (_id: string, _data: unknown) => {
    // TODO: return api.put(`${API_ENDPOINTS.CERTIFICATES}/${id}`, data);
    throw new Error('Not implemented yet');
  },
  delete: async (_id: string) => {
    // TODO: return api.delete(`${API_ENDPOINTS.CERTIFICATES}/${id}`);
    throw new Error('Not implemented yet');
  },
};
