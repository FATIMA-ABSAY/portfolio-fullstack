/**
 * Application Routes
 *
 * Defines all React Router routes for public and admin pages.
 * Public routes use MainLayout; admin routes use AdminLayout.
 * Admin routes should be protected with authentication checks.
 */

import { Routes, Route } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import AdminLayout from '@/components/layout/AdminLayout';
import ProtectedRoute from '@/components/shared/ProtectedRoute';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Skills from '@/pages/Skills';
import Projects from '@/pages/Projects';
import Experience from '@/pages/Experience';
import Certificates from '@/pages/Certificates';
import Contact from '@/pages/Contact';
import AdminLogin from '@/pages/AdminLogin';
import AdminContacts from '@/pages/AdminContacts';
import Dashboard from '@/pages/Dashboard';
import { ROUTES } from '@/constants/routes';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public single-page portfolio — all sections on the Home route */}
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />

        {/* Other public routes wrapped in MainLayout */}
        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.SKILLS} element={<Skills />} />
        <Route path={ROUTES.PROJECTS} element={<Projects />} />
        <Route path={ROUTES.EXPERIENCE} element={<Experience />} />
        <Route path={ROUTES.CERTIFICATES} element={<Certificates />} />
        <Route path={ROUTES.CONTACT} element={<Contact />} />
      </Route>

      {/* Admin login (no layout wrapper) */}
      <Route path={ROUTES.ADMIN.LOGIN} element={<AdminLogin />} />

      {/* Admin routes wrapped in AdminLayout — protected by auth */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="contacts" element={<AdminContacts />} />
        </Route>
        {/* TODO: Add admin CRUD page routes for projects, skills, etc. */}
      </Route>
    </Routes>
  );
}
