/**
 * About Page
 *
 * Personal introduction and professional summary.
 * Displays bio, profile photo, and key highlights.
 */

import { useTranslation } from '@/hooks/useTranslation';

export default function About() {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">{t('aboutTitle')}</h1>
      {/* TODO: Fetch and display about content from API or CMS */}
    </section>
  );
}
