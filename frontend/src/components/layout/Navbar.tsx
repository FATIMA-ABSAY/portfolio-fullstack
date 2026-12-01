/**
 * Navbar Component
 *
 * Main navigation bar of the single-page portfolio.
 * Sticky at the top of the page, dark warm background with sage accents.
 * Fully responsive: horizontal links on large screens, hamburger
 * dropdown menu on mobile. Highlights the section currently in view.
 */

import { useState } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTranslation } from '@/hooks/useTranslation';
import { SUPPORTED_LANGUAGES } from '@/contexts/LanguageContext';
import { SITE } from '@/constants/site';
import { cn } from '@/utils/cn';

const NAV_LINKS = [
  { id: 'home', labelKey: 'navHome' },
  { id: 'about', labelKey: 'navAbout' },
  { id: 'skills', labelKey: 'navSkills' },
  { id: 'projects', labelKey: 'navProjects' },
  { id: 'experience', labelKey: 'navExperience' },
  { id: 'education', labelKey: 'navEducation' },
  { id: 'certificates', labelKey: 'navCertificates' },
  { id: 'contact', labelKey: 'navContact' },
] as const;

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

/** Accessible native language selector — EN / FR / ES. */
function LanguageSelector() {
  const { language, setLanguage, t } = useTranslation();

  return (
    <select
      value={language}
      onChange={(event) =>
        setLanguage(event.currentTarget.value as (typeof SUPPORTED_LANGUAGES)[number])
      }
      className="rounded-md border border-border bg-dark px-3 py-2 text-sm font-medium text-soft transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={t('navLanguage')}
    >
      {SUPPORTED_LANGUAGES.map((lang) => (
        <option key={lang} value={lang}>
          {lang.toUpperCase()}
        </option>
      ))}
    </select>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useTranslation();
  const activeSection = useActiveSection(SECTION_IDS);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isActive = (id: string) => activeSection === id;

  const desktopLinkClasses = (id: string) =>
    cn(
      'relative rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200',
      isActive(id)
        ? 'bg-accent text-white'
        : 'text-soft hover:bg-primary/10 hover:text-dark',
    );

  const mobileLinkClasses = (id: string) =>
    cn(
      'block w-full rounded-md px-4 py-3 text-base font-medium transition-colors duration-200',
      isActive(id)
        ? 'bg-accent text-white'
        : 'text-soft hover:bg-primary/10 hover:text-dark',
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-dark/95 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6"
        aria-label={t('navPrimary')}
      >
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-[0.15em] text-white transition-colors duration-200 hover:text-accent"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 shrink-0 text-accent"
            aria-hidden="true"
          >
            <path d="M16 18 22 12 16 6" />
            <path d="M8 6 14 12 8 18" />
          </svg>
          {SITE.name}
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button type="button" onClick={() => scrollToSection(link.id)} className={desktopLinkClasses(link.id)}>
                {t(link.labelKey)}
              </button>
            </li>
          ))}
          <li>
            <LanguageSelector />
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-md p-2 text-soft transition-colors duration-200 hover:bg-primary/10 hover:text-dark lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? t('navCloseMenu') : t('navOpenMenu')}
        >
          <span className="relative block h-[14px] w-5" aria-hidden="true">
            <span
              className={cn(
                'absolute left-0 top-[3px] h-[2px] w-5 rounded-full bg-current transition-all duration-300',
                menuOpen && 'top-1/2 -translate-y-1/2 -rotate-45',
              )}
            />
            <span
              className={cn(
                'absolute bottom-[3px] left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300',
                menuOpen && 'bottom-auto top-1/2 -translate-y-1/2 rotate-135',
              )}
            />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <ul id="mobile-nav-menu" className="border-t border-border bg-dark lg:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button type="button" onClick={() => scrollToSection(link.id)} className={mobileLinkClasses(link.id)}>
                {t(link.labelKey)}
              </button>
            </li>
          ))}
          <li>
            <div className="flex items-center justify-center px-4 py-3">
              <LanguageSelector />
            </div>
          </li>
        </ul>
      )}
    </header>
  );
}
