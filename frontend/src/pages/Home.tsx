/**
 * Home Page
 *
 * Public entry of the portfolio — single-page layout.
 * The Hero section introduces Fatima Absay and leads to the projects.
 */

import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Certificates from '@/components/sections/Certificates';
import Contact from '@/components/sections/Contact';
import { SOCIAL_LINKS } from '@/constants/site';
import { useTranslation } from '@/hooks/useTranslation';

export default function Home() {
  const { t } = useTranslation();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section id="home" className="relative min-h-[calc(100svh_-_4rem)] overflow-hidden bg-dark">
        {/* Background image — immersive hero backdrop, positioned on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-dark hero-background"
          style={{
            backgroundImage: "url('/images/hero.png')",
          }}
        />

        {/* Subtle dark gradient overlay — keeps the copy readable over the image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-dark/85 via-dark/55 to-transparent"
        />

        {/* Mobile: vertical dark overlay stacked on top of the image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,14,6,0.92),rgba(26,14,6,0.6)] md:hidden"
        />

        {/* Hero content — rendered directly over the background image, aligned left */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh_-_4rem)] w-full max-w-7xl items-center px-6 py-20 lg:py-28">
          <div className="relative w-full max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-soft sm:text-sm">{t('heroGreeting')}</p>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-wide text-white sm:text-6xl lg:text-7xl">
              <span className="font-bold text-soft">
                FATIMA <span className="text-accent" style={{ color: '#F5F3EE' }}>ABSAY</span>
              </span>
            </h1>

            <p className="mt-3 text-xl font-semibold tracking-wide text-accent sm:text-2xl" style={{ color: '#FFFFFF' }}>{t('heroRole')}</p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft sm:text-lg">{t('heroShortBio')}</p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-8 py-3 font-semibold text-[16px] text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {t('heroCtaProjects')}
              </button>

              <button
                type="button"
                onClick={scrollToAbout}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-soft bg-transparent px-8 py-3 font-semibold text-[16px] text-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft"
              >
                {t('heroCtaAbout')}
              </button>
            </div>

            {/* Social links — small icons displayed under the actions */}
            <div className="mt-12 flex items-center gap-6">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                aria-label={t('heroGithub')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft/25 text-soft transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={t('heroLinkedin')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft/25 text-soft transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.email}
                aria-label={t('heroEmail')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft/25 text-soft transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
    </>
  );
}
