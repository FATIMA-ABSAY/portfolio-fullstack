/**
 * Authentication Service
 *
 * Frontend service for admin authentication API calls.
 * Handles login, logout, token refresh, and profile retrieval.
 * Stores JWT token in localStorage on successful login.
 */

import { api } from './api';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import type { ApiResponse, User } from '@/types';

export interface AuthResult {
  user: User;
  token: string;
}

export const authService = {
  /** Authenticate admin and store JWT token */
  login: async (email: string, password: string): Promise<ApiResponse<AuthResult>> => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, { email, password });
    return response.data;
  },

  /** Clear stored token and call logout endpoint */
  logout: async () => {
    // TODO: await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    localStorage.removeItem('token');
  },

  /** Refresh the JWT token */
  refreshToken: async (): Promise<unknown> => {
    // TODO: return api.post(API_ENDPOINTS.AUTH.REFRESH);
    throw new Error('Not implemented yet');
  },

  /** Get authenticated admin profile */
  getProfile: async (): Promise<unknown> => {
    // TODO: return api.get(API_ENDPOINTS.AUTH.PROFILE);
    throw new Error('Not implemented yet');
  },
};
