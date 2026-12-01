/**
 * Axios API Client
 *
 * Pre-configured Axios instance for all backend API requests.
 * Automatically attaches JWT token from localStorage to requests.
 * Handles 401 responses by redirecting to admin login.
 */

import axios from 'axios';
import { env } from '@/config/env';

/** Configured Axios instance with base URL and default headers */
export const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

/** Request interceptor — attaches JWT token if available */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/** Response interceptor — handles authentication errors globally */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  },
);
