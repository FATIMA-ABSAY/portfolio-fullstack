/**
 * Protected Route
 *
 * Route guard for admin pages. Redirects to the admin login page
 * when the user is not authenticated. Renders the child route
 * through an Outlet when authenticated.
 */

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.ADMIN.LOGIN} replace />;
  }

  return <Outlet />;
}
