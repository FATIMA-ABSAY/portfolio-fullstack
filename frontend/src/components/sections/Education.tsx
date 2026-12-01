/**
 * Education Section
 *
 * Presents the academic path of the developer: degrees, institutions
 * and grades. Only information explicitly provided is displayed.
 *
 * Design: centered header (graduation eyebrow, serif title, decorative
 * underline and subtitle) followed by a two-column layout — a photo-based
 * diploma composition (sage offset frame, floating glassmorphism cards)
 * on the left, and diploma cards on the right.
 *
 * Design tokens follow the portfolio palette (sage family, mint,
 * white) and the typography already used across the site (serif for the
 * headings, sans-serif for the body text).
 */

import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { GraduationCap, Star } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';
import './Education.css';

type Education = {
  id: string;
  degree: string;
  institution?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  icon: 'university' | 'atom';
  description?: string;
  academicProject?: {
    title: string;
    description: string;
    responsibilities?: string[];
    technologies?: string[];
  };
};

/** Academic entries explicitly provided for the portfolio. */
const EDUCATIONS: Education[] = [
  {
    id: 'licence',
    degree: 'Licence en Mathématiques et Informatique - Génie Logiciel',
    institution: 'Université Ibn Zohr',
    startDate: '2019',
    endDate: '2024',
    icon: 'university',
    description:
      'Software Engineering degree focused on software development, programming, databases, algorithms, and computer systems. Completed an academic project on intelligent parking simulation using C, Contiki OS, Cooja, and the RPL routing protocol.',
    academicProject: {
      title: 'Intelligent Parking System Simulation',
      description:
        'Designed and developed an intelligent parking system simulation as an academic project using IoT and wireless sensor network technologies.',
      responsibilities: [
        'Simulated an intelligent parking system using Contiki OS and the Cooja simulator.',
        'Used the C programming language to implement project logic.',
        'Explored wireless sensor network communication using the RPL routing protocol.',
        'Studied the simulation of connected devices and network communication in an IoT environment.',
      ],
      technologies: ['C', 'Contiki OS', 'Cooja', 'RPL', 'IoT', 'Wireless Sensor Networks'],
    },
  },
  {
    id: 'bac',
    degree: 'Baccalauréat Sciences Physiques',
    startDate: '2016',
    endDate: '2019',
    grade: 'Très Bien',
    icon: 'atom',
    description:
      'Completed a Physical Sciences Baccalaureate with a strong foundation in mathematics, physics, analytical thinking, and problem-solving.',
  },
];

/** Translation keys associated with each education entry. */
const EDUCATION_TEXT_KEYS: Record<
  string,
  {
    degree?: TranslationKey;
    description?: TranslationKey;
    academicProjectTitle?: TranslationKey;
    academicProjectDescription?: TranslationKey;
    academicProjectResponsibilities?: TranslationKey[];
  }
> = {
  licence: {
    degree: 'educationLicenceDegree',
    description: 'educationLicenceDescription',
    academicProjectTitle: 'educationLicenceAcademicProjectTitle',
    academicProjectDescription: 'educationLicenceAcademicProjectDescription',
    academicProjectResponsibilities: [
      'educationLicenceAcademicProjectResponsibility1',
      'educationLicenceAcademicProjectResponsibility2',
      'educationLicenceAcademicProjectResponsibility3',
      'educationLicenceAcademicProjectResponsibility4',
    ],
  },
  bac: {
    degree: 'educationBacDegree',
    description: 'educationBacDescription',
  },
};

/** Returns the translation keys of an education entry, by its id. */
const getEducationText = (id?: string) => (id ? EDUCATION_TEXT_KEYS[id] : undefined);

/** University / academic building icon used for licence cards. */
function UniversityIcon() {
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
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.398l-3.068-1.897a1 1 0 0 0-.921-.56H17.525a1 1 0 0 0-.99.874l-.36 2.48a1 1 0 0 1-1.01.294l-3.736-.993" />
      <path d="M16 8 2 3v17l4-2 4 2 8-5 4 2V3l-4 2-4-2z" />
      <path d="M6.379 18.12c1.11-3.07 4.256-5.098 8.62-5.098s7.509 2.028 8.619 5.098" />
    </svg>
  );
}

/** Atom icon used for the physical sciences (Baccalauréat) card. */
function AtomIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 10 10h-10z" />
      <path d="M12 22a10 10 0 0 1-10-10h10z" />
      <path d="M2 12h20" />
    </svg>
  );
}

/** Calendar icon used next to the academic period labels. */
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

/** Star icon used by the "Très Bien" grade badge. */
function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/** Arrow icon used by the "View Details" action button. */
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

/**
 * Visual composition of the education section: a diploma photo framed by an
 * sage offset frame, a small books photo, and floating glassmorphism cards.
 *
 * TODO: replace the temporary Unsplash image URLs with the local assets
 *       (/assets/education/main.jpg and /assets/education/small.jpg) once the
 *       real photos are available.
 */
function EducationVisual() {
  const { t } = useTranslation();

  return (
    <div className="edu-visual__stage">
      <div className="edu-visual__glow" aria-hidden="true" />
      <div className="edu-visual__frame" aria-hidden="true" />
      <div className="edu-visual__photo">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=900&fm=jpg"
          alt={t('educationImageGraduationAlt')}
          loading="lazy"
        />
        <div className="edu-visual__photo-overlay" aria-hidden="true" />
      </div>
      <div className="edu-visual__photo-small">
        <img
          src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=300&fm=jpg"
          alt={t('educationImageLibraryAlt')}
          loading="lazy"
        />
      </div>
      <div className="edu-visual__float-card edu-visual__float-card--license">
        <GraduationCap className="edu-visual__float-icon" aria-hidden="true" />
        <span className="edu-visual__float-text">{t('educationLicenceYear')}</span>
      </div>
      <div className="edu-visual__float-card edu-visual__float-card--grade">
        <Star className="edu-visual__float-icon edu-visual__float-icon--gold" aria-hidden="true" />
        <span className="edu-visual__float-text">{t('educationLicenceGrade')}</span>
      </div>
    </div>
  );
}

export default function Education() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const [selectedEducation, setSelectedEducation] = useState<Education | null>(null);
  const { t } = useTranslation();
  const selectedEducationText = selectedEducation ? EDUCATION_TEXT_KEYS[selectedEducation.id] : undefined;

  useEffect(() => {
    if (!selectedEducation) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedEducation]);

  return (
    <section id="education" className="education">
      <div className="education__container">
        <header className="education__header">
          <h2 className="education__title">{t('educationTitle')}</h2>

          <svg className="education__title-underline" viewBox="0 0 120 12" fill="none" aria-hidden="true">
            <path
              d="M2 8 C 20 2, 40 14, 60 8 S 100 4, 118 8"
              stroke="var(--accent, #648574)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </header>

        <div className="education__layout">
          <div className="education__visual">
            <EducationVisual />
          </div>

          <div ref={ref} className={`education__cards${inView ? ' is-visible' : ''}`}>
            <ol className="education__timeline">
              {EDUCATIONS.map((education) => {
                const educationText = getEducationText(education.id);

                return (
                <li key={`${education.institution ?? ''}-${education.degree}`} className="education-card">
                  <div className="education-card__inner">
                    <span className="education-card__icon">
                      {education.icon === 'university' ? <UniversityIcon /> : <AtomIcon />}
                    </span>

                    <div className="education-card__content">
                      <h3 className="education-card__degree">{educationText?.degree ? t(educationText.degree) : education.degree}</h3>

                      {education.institution && <p className="education-card__institution">{education.institution}</p>}

                      <div className="education-card__meta">
                        <p className="education-card__period">
                          <CalendarIcon />
                          {education.startDate} — {education.endDate}
                        </p>

                        {education.grade && (
                          <span className="education-card__badge">
                            <StarIcon />
                            {t('educationGrade')}
                          </span>
                        )}
                      </div>

                      {education.description && (
                        <p className="education-card__description">{educationText?.description ? t(educationText.description) : education.description}</p>
                      )}

                      <div className="education-card__actions">
                        <button type="button" className="education-card__details" onClick={() => setSelectedEducation(education)}>
                          {t('educationViewDetails')}
                          <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
                );
              })}
            </ol>
          </div>

          {selectedEducation && (
            <div
              className="education-modal"
              role="dialog"
              aria-modal="true"
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  setSelectedEducation(null);
                }
              }}
            >
              <div className="education-modal__panel">
                <button type="button" className="education-modal__close" aria-label={t('educationClose')} onClick={() => setSelectedEducation(null)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>

                <div className="education-modal__header">
                  <span className="education-modal__logo">
                    {selectedEducation.icon === 'university' ? <UniversityIcon /> : <AtomIcon />}
                  </span>
                  <div className="education-modal__heading">
                    <h3 className="education-modal__title">{selectedEducationText?.degree ? t(selectedEducationText.degree) : selectedEducation.degree}</h3>
                    {selectedEducation.institution && <p className="education-modal__company">{selectedEducation.institution}</p>}
                  </div>
                </div>

                <div className="education-modal__meta">
                  <span className="education-modal__meta-item">
                    <CalendarIcon />
                    {selectedEducation.startDate} — {selectedEducation.endDate}
                  </span>
                </div>

                {selectedEducation.description && (
                  <p className="education-modal__description">{selectedEducationText?.description ? t(selectedEducationText.description) : selectedEducation.description}</p>
                )}

                {selectedEducation.academicProject && (
                  <div className="education-modal__section">
                    <h4 className="education-modal__section-title">{t('educationAcademicProject')}</h4>
                    <p className="education-modal__project-description font-semibold">
                      {selectedEducationText?.academicProjectTitle
                        ? t(selectedEducationText.academicProjectTitle)
                        : selectedEducation.academicProject.title}
                    </p>
                    <p className="education-modal__project-description">{selectedEducationText?.academicProjectDescription ? t(selectedEducationText.academicProjectDescription) : selectedEducation.academicProject.description}</p>

                    {selectedEducation.academicProject.responsibilities &&
                      selectedEducation.academicProject.responsibilities.length > 0 && (
                        <ul className="education-modal__list">
                          {selectedEducation.academicProject.responsibilities.map((responsibility, index) => (
                            <li key={`${responsibility}-${index}`}>
                              {selectedEducationText?.academicProjectResponsibilities?.[index]
                                ? t(selectedEducationText.academicProjectResponsibilities[index])
                                : responsibility}
                            </li>
                          ))}
                        </ul>
                      )}

                    {selectedEducation.academicProject.technologies && selectedEducation.academicProject.technologies.length > 0 && (
                      <div className="education-modal__tags">
                        {selectedEducation.academicProject.technologies.map((technology) => (
                          <span key={technology} className="education-modal__tag">{technology}</span>
                        ))}
                      </div>
                    )}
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
