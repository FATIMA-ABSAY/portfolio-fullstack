/**
 * Experience Page
 *
 * Displays professional work experience timeline.
 * Fetches experience data from the backend API via experienceService.
 */

import { useTranslation } from '@/hooks/useTranslation';

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">
        {t('experienceTitle')} {t('experienceAccent')}
      </h1>
      {/* TODO: Fetch experiences via experienceService.getAll() and render timeline */}
    </section>
  );
}
