/**
 * Experience Section
 *
 * Presents the professional experiences with a modern, elegant, premium
 * two-column layout:
 * - a decorative collage of company photo cards on the left,
 * - a refined vertical timeline of experience cards on the right.
 *
 * Design tokens follow the portfolio palette (sage family, cream
 * background) and the typography already used across the site (serif for the
 * headings, sans-serif for the body text).
 */

import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import AttestationButton from '@/components/AttestationButton';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';
import './Experience.css';

type Experience = {
  role: string;
  organisation: string;
  location?: string;
  employmentType?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  responsibilities?: string[];
  technicalContributions?: string[];
  skillsDeveloped?: string[];
  technologies?: string[];
  certificate?: string;
  attestation?: string;
  category: 'dev' | 'devops' | 'admin';
};

/** Professional experiences explicitly provided for the portfolio — most recent first. */
const EXPERIENCES: Experience[] = [
  {
    role: 'Full Stack Developer Intern',
    organisation: 'STABEL',
    location: 'Morocco',
    startDate: 'July 2026',
    endDate: 'October 2026',
    category: 'dev',
    description:
      "During my Full Stack Developer internship at STABEL, I contributed to the design and development of a new company website showcasing the agency's digital services, working from initial UI/UX mockups through frontend and backend implementation, database design, SEO, and multilingual support.",
    responsibilities: [
      'Designed the initial UI/UX mockups using Figma and implemented responsive interfaces with React and TypeScript.',
      'Developed the full-stack web application using Node.js, Express, PostgreSQL, and Prisma ORM.',
      'Integrated the frontend and backend functionality into a complete web application.',
      'Improved SEO visibility and implemented multilingual support for three languages.',
    ],
    technicalContributions: [
      'Designed responsive UI components and integrated them with backend APIs.',
      'Managed the database schema with Prisma ORM and connected the React frontend to the Node.js backend.',
      'Applied SEO improvements and implemented multilingual support for the website.',
    ],
    skillsDeveloped: [
      'UI/UX design with Figma',
      'Frontend development with React and TypeScript',
      'Backend development with Node.js and Express',
      'Database design with PostgreSQL and Prisma',
      'SEO optimization and multilingual web development',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Figma', 'Git'],
    certificate: '',
    attestation: '/certs/attestations/stabel-attestation.pdf',
  },
  {
    role: 'Receptionist / Front Desk Agent',
    organisation: 'CHU Agadir – Radiology Department',
    location: 'Morocco',
    startDate: 'November 2025',
    endDate: 'June 2026',
    category: 'admin',
    description:
      'During my time supporting the radiology department at CHU Agadir, I assisted with patient reception, appointment management, and administrative coordination within a healthcare environment.',
    responsibilities: [
      'Welcomed and received patients at the radiology department front desk.',
      'Managed patient appointments and radiology administrative records.',
      'Handled patient information and administrative data.',
      'Used RIS software to manage radiology appointments and patient information.',
      'Supported the daily administrative activities of the radiology department.',
      'Maintained and organized administrative data using Microsoft Excel.',
    ],
    technologies: ['RIS/PACS', 'ENOVA', 'Excel'],
    certificate: '',
  },
  {
    role: 'Frontend Developer Intern',
    organisation: 'Maktoub-Tech',
    location: 'Remote',
    startDate: 'July 2025',
    endDate: 'September 2025',
    category: 'dev',
    description:
      'During my Frontend Developer internship at Maktoub-Tech, I contributed to the development of a web-based dashboard, focusing on feature implementation, reusable components, and interface improvement.',
    responsibilities: [
      'Developed frontend features for a web-based dashboard using React.',
      'Built responsive and reusable UI components for the dashboard.',
      'Integrated frontend components with application data and APIs.',
      'Improved the dashboard interface and user experience.',
    ],
    technicalContributions: [
      'Built reusable React components and integrated them with dashboard data and APIs.',
    ],
    skillsDeveloped: [
      'React development',
      'Reusable component design',
      'Dashboard interface improvement',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
    certificate: '',
  },
  {
    role: 'DevOps Intern',
    organisation: 'VNB-IT',
    location: 'Remote',
    startDate: 'February 2025',
    endDate: 'May 2025',
    category: 'devops',
    description:
      'During my DevOps internship at VNB-IT, I worked on containerization, CI/CD automation, and infrastructure tooling, while exploring cloud and database deployment concepts.',
    responsibilities: [
      'Created Dockerfiles and containerized application environments with Docker.',
      'Contributed to CI/CD pipeline automation using GitHub Actions.',
      'Worked with Terraform to configure infrastructure automation.',
      'Researched AWS services including EC2, S3, and RDS for cloud infrastructure.',
      'Researched PostgreSQL deployment and clustering concepts.',
    ],
    technicalContributions: [
      'Containerized application environments with Docker and automated CI/CD pipelines with GitHub Actions.',
    ],
    skillsDeveloped: [
      'Docker containerization',
      'CI/CD automation',
      'Infrastructure as Code with Terraform',
      'Cloud infrastructure exploration',
    ],
    technologies: ['Docker', 'GitHub Actions', 'AWS', 'Terraform'],
    certificate: '',
    attestation: '/certs/attestations/vnb-it-attestation.pdf',
  },
];

/** Human readable experience category labels (displayed as colored badges). */
const CATEGORY_KEYS: Record<string, TranslationKey> = {
  STABEL: 'experienceCategoryStabel',
  'CHU Agadir – Radiology Department': 'experienceCategoryChu',
  'VNB-IT': 'experienceCategoryVnb',
  'Maktoub-Tech': 'experienceCategoryMaktoub',
};

/** Translation keys associated with each professional experience. */
const EXPERIENCE_TEXT_KEYS: Record<
  string,
  {
    role?: TranslationKey;
    description?: TranslationKey;
    responsibilities?: TranslationKey[];
    contributions?: TranslationKey[];
    skills?: TranslationKey[];
  }
> = {
  STABEL: {
    role: 'experienceStabelRole',
    description: 'experienceStabelDescription',
    responsibilities: [
      'experienceStabelResponsibility1',
      'experienceStabelResponsibility2',
      'experienceStabelResponsibility3',
      'experienceStabelResponsibility4',
    ],
    contributions: ['experienceStabelContribution1', 'experienceStabelContribution2', 'experienceStabelContribution3'],
    skills: [
      'experienceStabelSkill1',
      'experienceStabelSkill2',
      'experienceStabelSkill3',
      'experienceStabelSkill4',
      'experienceStabelSkill5',
    ],
  },
  'CHU Agadir – Radiology Department': {
    role: 'experienceChuRole',
    description: 'experienceChuDescription',
    responsibilities: [
      'experienceChuResponsibility1',
      'experienceChuResponsibility2',
      'experienceChuResponsibility3',
      'experienceChuResponsibility4',
      'experienceChuResponsibility5',
      'experienceChuResponsibility6',
    ],
  },
  'Maktoub-Tech': {
    role: 'experienceMaktoubRole',
    description: 'experienceMaktoubDescription',
    responsibilities: [
      'experienceMaktoubResponsibility1',
      'experienceMaktoubResponsibility2',
      'experienceMaktoubResponsibility3',
      'experienceMaktoubResponsibility4',
    ],
    contributions: ['experienceMaktoubContribution1'],
    skills: ['experienceMaktoubSkill1', 'experienceMaktoubSkill2', 'experienceMaktoubSkill3'],
  },
  'VNB-IT': {
    role: 'experienceVnbRole',
    description: 'experienceVnbDescription',
    responsibilities: [
      'experienceVnbResponsibility1',
      'experienceVnbResponsibility2',
      'experienceVnbResponsibility3',
      'experienceVnbResponsibility4',
      'experienceVnbResponsibility5',
    ],
    contributions: ['experienceVnbContribution1'],
    skills: [
      'experienceVnbSkill1',
      'experienceVnbSkill2',
      'experienceVnbSkill3',
      'experienceVnbSkill4',
    ],
  },
};

/** Returns the translation keys of a professional experience, by organisation. */
const getExperienceText = (organisation?: string) => (organisation ? EXPERIENCE_TEXT_KEYS[organisation] : undefined);

/** Company logo image of each professional experience. */
const COMPANY_LOGOS: Record<string, string> = {
  STABEL: '/images/experience/stabeldigital.png',
  'CHU Agadir – Radiology Department': '/images/experience/chu.png',
  'Maktoub-Tech': '/images/experience/maktoubteck.png',
  'VNB-IT': '/images/experience/vnb_it.jpeg',
};

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Parses values like "July 2026" into a month index and a year. */
const parsePeriodDate = (value?: string): { monthIndex: number; year: number } | null => {
  if (!value) return null;

  const parsed = value.trim().match(/^([A-Za-z]+)\s+(\d{4})$/);

  if (!parsed) return null;

  const monthIndex = MONTH_NAMES.indexOf(parsed[1]);

  if (monthIndex === -1) return null;

  return { monthIndex, year: Number.parseInt(parsed[2], 10) };
};

/** Automatically computes the experience duration in months ("4 months", ...). */
const getDurationLabel = (experience: Experience) => {
  const start = parsePeriodDate(experience.startDate);

  if (!start) return null;

  const endDate = experience.current ? new Date() : parsePeriodDate(experience.endDate);

  if (!endDate) return null;

  const end = endDate instanceof Date ? endDate : new Date(endDate.year, endDate.monthIndex, 1);
  const months = (end.getFullYear() - start.year) * 12 + (end.getMonth() - start.monthIndex);
  const duration = Math.max(0, months);

  return `${duration} month${duration > 1 ? 's' : ''}`;
};

export default function Experience() {
  const { ref, inView } = useInView<HTMLOListElement>();
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const { t } = useTranslation();
  const selectedExperienceText = selectedExperience ? EXPERIENCE_TEXT_KEYS[selectedExperience.organisation] : undefined;

  const period = (experience: Experience) =>
    [experience.startDate, experience.current ? t('experiencePresent') : experience.endDate]
      .filter(Boolean)
      .join(' – ');

  return (
    <section id="experience" className="experience">
      <div className="experience__container">
        <header className="experience__header">
          <div className="experience__heading">
            <h2 className="experience__title">
              {t('experienceTitle')} <span className="experience__title-accent">{t('experienceAccent')}</span>
            </h2>

            <svg className="experience__title-underline" viewBox="0 0 120 12" fill="none" aria-hidden="true">
              <path
                d="M2 8 C 20 2, 40 14, 60 8 S 100 4, 118 8"
                stroke="var(--accent, #648574)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </header>

        <div className="experience__layout">
          {/* Experience timeline — large horizontal cards */}
          {EXPERIENCES.length > 0 ? (
            <ol ref={ref} className={`experience__timeline${inView ? ' is-visible' : ''}`}>
              {EXPERIENCES.map((experience) => {
                const experienceText = getExperienceText(experience.organisation);

                return (
                <li
                  key={`${experience.organisation}-${experience.role}`}
                  className={`experience-card experience-card--${experience.category}${inView ? ' is-visible' : ''}`}
                >
                  <span className="experience-card__dot" aria-hidden="true" />

                  <div className="experience-card__inner">
                    <div className="experience-card__logo">
                      <img src={COMPANY_LOGOS[experience.organisation]} alt={experience.organisation} loading="lazy" />
                    </div>

                    <span className="experience-card__divider" aria-hidden="true" />

                    <div className="experience-card__content">
                      <div className="experience-card__top">
                        <div className="experience-card__heading-group">
                          <h3 className="experience-card__role">{experienceText?.role ? t(experienceText.role) : experience.role}</h3>

                          <p className="experience-card__company">{experience.organisation}</p>

                          {experience.endDate === null && (
                            <span className="experience-card__present">
                              <span className="experience-card__present-indicator" aria-hidden="true" />
                              {t('experiencePresent')}
                            </span>
                          )}
                        </div>

                        <div className="experience-card__top-actions">
                          {CATEGORY_KEYS[experience.organisation] && (
                            <span
                              className={`experience-card__category experience-card__category--${experience.category}`}
                            >
                              {t(CATEGORY_KEYS[experience.organisation])}
                            </span>
                          )}

                          <button type="button" className="experience-card__arrow" aria-label={t('experienceViewDetails')}>
                            <ArrowIcon />
                          </button>
                        </div>
                      </div>

                      <div className="experience-card__meta">
                        {(experience.startDate || experience.endDate || experience.current) && (
                          <span className="experience-card__meta-item">
                            <CalendarIcon />
                            {period(experience)}
                            {getDurationLabel(experience) ? ` · ${getDurationLabel(experience)}` : ''}
                          </span>
                        )}

                        {experience.location && (
                          <span className="experience-card__meta-item">
                            <MapPinIcon />
                            {experience.location}
                          </span>
                        )}
                      </div>

                      {experience.responsibilities && experience.responsibilities.length > 0 && (
                        <ul className="experience-card__list">
                          {experience.responsibilities.slice(0, 2).map((responsibility, index) => (
                            <li key={responsibility}>
                              <span className="experience-card__list-marker" aria-hidden="true" />

                              {experienceText?.responsibilities?.[index]
                                ? t(experienceText.responsibilities[index])
                                : responsibility}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="experience-card__actions">
                        <button type="button" className="experience-card__details" onClick={() => setSelectedExperience(experience)}>
                          {t('experienceViewDetails')}
                          <ArrowIcon />
                        </button>

                        {['STABEL', 'VNB-IT'].includes(experience.organisation) && experience.certificate && (
                          <a
                            className="experience-card__certificate"
                            href={experience.certificate}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t('experienceViewCertificate')}
                          </a>
                        )}

                        <AttestationButton
                          file={experience.attestation}
                          title={`${experience.organisation} - ${t('experienceAttestation')}`}
                          label={t('experienceViewAttestation')}
                        />
                      </div>
                    </div>
                  </div>
                </li>
                );
              })}
            </ol>
          ) : (
            <div className="experience__empty">
              <h3 className="experience__empty-title">{t('experienceEmptyTitle')}</h3>

              <p className="experience__empty-text">{t('experienceEmptyText')}</p>
            </div>
          )}

          {selectedExperience && (
            <div
              className="experience-modal"
              role="dialog"
              aria-modal="true"
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  setSelectedExperience(null);
                }
              }}
            >
              <div className="experience-modal__panel">
                <button type="button" className="experience-modal__close" aria-label={t('experienceClose')} onClick={() => setSelectedExperience(null)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>

                <div className="experience-modal__header">
                  <span className="experience-modal__logo">
                    <img src={COMPANY_LOGOS[selectedExperience.organisation]} alt={selectedExperience.organisation} />
                  </span>
                  <div className="experience-modal__heading">
                    <h3 className="experience-modal__title">{selectedExperienceText?.role ? t(selectedExperienceText.role) : selectedExperience.role}</h3>
                    <p className="experience-modal__company">{selectedExperience.organisation}</p>
                  </div>
                </div>

                <div className="experience-modal__meta">
                  {(selectedExperience.startDate || selectedExperience.endDate || selectedExperience.current) && (
                    <span className="experience-modal__meta-item">
                      <CalendarIcon />
                      {period(selectedExperience)}
                      {getDurationLabel(selectedExperience) ? ` · ${getDurationLabel(selectedExperience)}` : ''}
                    </span>
                  )}
                  {selectedExperience.location && (
                    <span className="experience-modal__meta-item">
                      <MapPinIcon />
                      {selectedExperience.location}
                    </span>
                  )}
                </div>

                {selectedExperience.description && (
                  <p className="experience-modal__description">{selectedExperienceText?.description ? t(selectedExperienceText.description) : selectedExperience.description}</p>
                )}

                {selectedExperience.responsibilities && selectedExperience.responsibilities.length > 0 && (
                  <div className="experience-modal__section">
                    <h4 className="experience-modal__section-title">{t('experienceResponsibilities')}</h4>
                    <ul className="experience-modal__list">
                      {selectedExperience.responsibilities.map((responsibility, index) => (
                        <li key={`${responsibility}-${index}`}>
                          {selectedExperienceText?.responsibilities?.[index]
                            ? t(selectedExperienceText.responsibilities[index])
                            : responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedExperience.technicalContributions && selectedExperience.technicalContributions.length > 0 && (
                  <div className="experience-modal__section">
                    <h4 className="experience-modal__section-title">{t('experienceTechnicalContributions')}</h4>
                    <ul className="experience-modal__list">
                      {selectedExperience.technicalContributions.map((contribution, index) => (
                        <li key={`${contribution}-${index}`}>
                          {selectedExperienceText?.contributions?.[index]
                            ? t(selectedExperienceText.contributions[index])
                            : contribution}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedExperience.skillsDeveloped && selectedExperience.skillsDeveloped.length > 0 && (
                  <div className="experience-modal__section">
                    <h4 className="experience-modal__section-title">{t('experienceSkillsDeveloped')}</h4>
                    <ul className="experience-modal__list">
                      {selectedExperience.skillsDeveloped.map((skill, index) => (
                        <li key={skill}>{selectedExperienceText?.skills?.[index] ? t(selectedExperienceText.skills[index]) : skill}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedExperience.technologies && selectedExperience.technologies.length > 0 && (
                  <div className="experience-modal__section">
                    <h4 className="experience-modal__section-title">{t('experienceTechnologiesUsed')}</h4>
                    <div className="experience-modal__tags">
                      {selectedExperience.technologies.map((technology) => (
                        <span key={technology} className="experience-modal__tag">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
