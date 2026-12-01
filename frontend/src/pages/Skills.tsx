/**
 * Skills Page
 *
 * Displays technical skills grouped by category.
 * Fetches skill data from the backend API via skillService.
 */

import { useTranslation } from '@/hooks/useTranslation';

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">{t('skillsTitle')}</h1>
      {/* TODO: Fetch skills via skillService.getAll() and display by category */}
    </section>
  );
}
