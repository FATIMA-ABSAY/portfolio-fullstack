/**
 * Contact Page
 *
 * Contact form for portfolio visitors to send messages.
 * Submits form data to the backend via contactService.
 */

import { useTranslation } from '@/hooks/useTranslation';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">{t('contactTitle')}</h1>
      {/* TODO: Build contact form and submit via contactService.submit() */}
    </section>
  );
}
