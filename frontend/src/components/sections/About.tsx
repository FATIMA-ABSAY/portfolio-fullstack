/**
 * About Section
 *
 * Presents the developer profile, the software engineering background
 * and the interest in frontend / backend development.
 * Rendered as a modern personal card with a soft gradient backdrop,
 * text column and oval photo with frosted glass bubbles.
 * Content stays factual: no personal information is invented here.
 */

import { useInView } from '@/hooks/useInView';
import { useTranslation } from '@/hooks/useTranslation';
import './About.css';

export default function About() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const { t } = useTranslation();

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="about">
      <div className="about__container">
        <div ref={ref} className={`about__card${inView ? ' is-visible' : ''}`}>
          <div className="about__card-header">
            <span className="about__badge">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 18l6-6-6-6" />
                <path d="M8 6l-6 6 6 6" />
              </svg>
            </span>
          </div>

          <div className="about__content">
            <div className="about__text">
            <div className="about__heading">
                <div className="about__accent-line" aria-hidden="true" />

                <h2 className="about__title">{t('aboutTitle')}</h2>
              </div>

              <p className="about__paragraph">{t('aboutParagraph1')}</p>

              <p className="about__paragraph">{t('aboutParagraph2')}</p>

              <p className="about__paragraph">{t('aboutParagraph3')}</p>

              <button type="button" className="about__cta" onClick={scrollToContact}>
                {t('aboutCta')}
              </button>
            </div>

            <div className="about__photo-col">
              <div className="about__bubble about__bubble--1" aria-hidden="true" />
              <div className="about__bubble about__bubble--2" aria-hidden="true" />

              <div className="about__photo-frame">
                <img src="/images/About.jpg" alt="Fatima Absay" className="about__photo" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
