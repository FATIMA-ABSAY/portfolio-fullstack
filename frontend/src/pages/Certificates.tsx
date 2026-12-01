/**
 * Certificates Page
 *
 * Displays professional certifications and credentials.
 * Fetches certificate data from the backend API via certificateService.
 */

import { useTranslation } from '@/hooks/useTranslation';

export default function Certificates() {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">{t('certificatesTitle')}</h1>
      {/* TODO: Fetch certificates via certificateService.getAll() and render cards */}
    </section>
  );
}
