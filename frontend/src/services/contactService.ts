/**
 * Contact Service
 *
 * Frontend service for contact form submission and admin message endpoints API calls.
 * Used by the Contact section for visitor submissions and by the Admin Messages page.
 */

import { api } from './api';
import type { ApiResponse } from '@/types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
  /** Whether the notification email was delivered for this submission */
  emailSent?: boolean;
}

export const contactService = {
  submit: async (data: ContactFormData): Promise<ApiResponse<ContactMessage>> => {
    const response = await api.post(API_ENDPOINTS.CONTACTS, data);
    return response.data;
  },

  getAll: async (): Promise<ApiResponse<ContactMessage[]>> => {
    const response = await api.get(API_ENDPOINTS.CONTACTS);
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<ContactMessage>> => {
    const response = await api.get(`${API_ENDPOINTS.CONTACTS}/${id}`);
    return response.data;
  },

  markAsRead: async (id: string): Promise<ApiResponse<ContactMessage>> => {
    const response = await api.patch(`${API_ENDPOINTS.CONTACTS}/${id}/read`);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<ContactMessage>> => {
    const response = await api.delete(`${API_ENDPOINTS.CONTACTS}/${id}`);
    return response.data;
  },
};
