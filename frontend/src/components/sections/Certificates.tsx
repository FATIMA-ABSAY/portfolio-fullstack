/**
 * Certificates Section
 *
 * Presents the certificates of the developer, including completed workshop
 * certificates and in-progress certifications.
 *
 * Design: section background with decorative blobs / dot grid / ring, and
 * scroll-triggered card animations (fade + rise) with hover interactions
 * (lift, shadow, rotating rings, dashed border drift, pulsing dot, button
 * shine/arrow).
 */

import { useInView } from '@/hooks/useInView';
import AttestationButton from '@/components/AttestationButton';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';
import './Certificates.css';

type Certificate = {
  title: string;
  issuer?: string;
  statusKey?: TranslationKey;
  date?: string;
  typeKey?: TranslationKey;
  descriptionKey?: TranslationKey;
  attestation?: string;
};

/** Certificates explicitly provided for the portfolio. */
const CERTIFICATES: Certificate[] = [
  {
    title: 'AI for Mobile App Prototyping',
    issuer: 'Orange Digital Center Agadir',
    date: '2026-11-12',
    typeKey: 'certificatesTypeCertificateOfAttendance',
    descriptionKey: 'certificatesAiWorkshopDescription',
    attestation: '/certs/certificates/orange-digital-center.pdf',
  },
  {
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    statusKey: 'certificatesStatusInProgress',
    descriptionKey: 'certificatesAzureDescription',
    attestation: '',
  },
];

export default function Certificates() {
  const { language, t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <section id="certificates" className="bg-soft">
      <div className="certificates__container">
        <div className="certificates__heading">
          <h2 className="certificates__title">{t('certificatesTitle')}</h2>

          <svg className="certificates__title-underline" viewBox="0 0 120 12" fill="none" aria-hidden="true">
            <path
              d="M2 8 C 20 2, 40 14, 60 8 S 100 4, 118 8"
              stroke="var(--accent, #648574)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {CERTIFICATES.length > 0 ? (
          <div ref={ref} className={`certificates-grid mt-10 grid gap-6 md:grid-cols-2${inView ? ' is-visible' : ''}`}>
            {CERTIFICATES.map((certificate, index) => {
              const isInProgress = certificate.statusKey === 'certificatesStatusInProgress';
              const date = certificate.date
                ? new Intl.DateTimeFormat(language, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  }).format(new Date(`${certificate.date}T12:00:00`))
                : undefined;

              return (
                <div
                  key={certificate.title}
                  className={`certificate-card group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 animate-fade-in-up${isInProgress ? ' certificate-card--in-progress' : ''}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <span className={`certificate-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${isInProgress ? 'certificate-icon--in-progress' : ''}`}>
                    {isInProgress ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 text-accent"
                        aria-hidden="true"
                      >
                        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 text-accent"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="6" />
                        <path d="M15.477 13 17 21l-5-3-5 3 1.523-8z" />
                      </svg>
                    )}
                  </span>

                  <h3 className="mt-4 font-display text-xl font-bold text-dark">
                    {certificate.title}
                  </h3>

                  {certificate.issuer && (
                    <p className="mt-2 font-semibold text-text-muted">{certificate.issuer}</p>
                  )}

                  {date && (
                    <p className="mt-1 text-sm font-medium text-accent">{date}</p>
                  )}

                  {certificate.statusKey ? (
                    <p className={`mt-3 inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide certificate-badge ${isInProgress ? 'certificate-badge--in-progress' : 'certificate-badge--completed'}`}>
                      {t(certificate.statusKey)}
                    </p>
                  ) : (
                    certificate.typeKey && (
                      <p className={`mt-3 inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide certificate-badge ${isInProgress ? 'certificate-badge--in-progress' : 'certificate-badge--completed'}`}>
                        {t(certificate.typeKey)}
                      </p>
                    )
                  )}

                  {certificate.descriptionKey && (
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {t(certificate.descriptionKey)}
                    </p>
                  )}

                  <AttestationButton
                    file={certificate.attestation}
                    title={certificate.title}
                    label={t('experienceViewCertificate')}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-sm sm:p-12">
            <h3 className="font-display text-2xl font-bold text-dark">{t('certificatesEmptyTitle')}</h3>

            <p className="mt-4 text-text-muted">
              {t('certificatesEmptyText')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
