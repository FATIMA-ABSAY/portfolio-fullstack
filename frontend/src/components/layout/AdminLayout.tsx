/**
 * Admin Layout Component
 *
 * Wraps all admin dashboard pages with sidebar navigation.
 * Provides consistent admin panel structure for CRUD management.
 * Protected routes should be wrapped with auth check before rendering.
 */

import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';

/** Admin sidebar navigation links */
const adminLinks = [
  { label: 'Dashboard', path: ROUTES.ADMIN.DASHBOARD },
  { label: 'Projects', path: ROUTES.ADMIN.PROJECTS },
  { label: 'Skills', path: ROUTES.ADMIN.SKILLS },
  { label: 'Certificates', path: ROUTES.ADMIN.CERTIFICATES },
  { label: 'Experience', path: ROUTES.ADMIN.EXPERIENCE },
  { label: 'Education', path: ROUTES.ADMIN.EDUCATION },
  { label: 'Images', path: ROUTES.ADMIN.IMAGES },
  { label: 'CV Upload', path: ROUTES.ADMIN.CV },
  { label: 'Contacts', path: ROUTES.ADMIN.CONTACTS },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.ADMIN.LOGIN);
  };

  return (
    <div className="min-h-screen flex bg-bg">
      <aside className="w-64 bg-dark text-white p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-8">Admin Panel</h2>

        <nav className="flex-1 space-y-2">
          {adminLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="block px-4 py-2 rounded hover:bg-primary/10 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-4 px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition-colors"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
