/**
 * useAuth Hook
 *
 * Custom hook to access authentication context from any component.
 * Must be used within an AuthProvider ancestor.
 * Returns user state, authentication status, and auth methods.
 */

import { useContext } from 'react';
import { AuthContext } from '@/contexts/AuthContext';

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
