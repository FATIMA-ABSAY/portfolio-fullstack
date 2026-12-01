/**
 * Main Layout Component
 *
 * Wraps all public-facing pages with Navbar and Footer.
 * Provides consistent page structure across the portfolio site.
 * Uses React Router Outlet to render nested page components.
 */

import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
