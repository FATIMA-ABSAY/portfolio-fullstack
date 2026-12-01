/**
 * Projects Page
 *
 * Showcases portfolio projects with images and technology tags.
 * Fetches project data from the backend API via projectService.
 */

import { useTranslation } from '@/hooks/useTranslation';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">{t('projectsTitle')}</h1>
      {/* TODO: Fetch projects via projectService.getAll() and render project cards */}
    </section>
  );
}
