/**
 * Skills Section
 *
 * Displays the technical skills of the developer grouped by category:
 * Frontend Development, Backend Development, Programming Languages,
 * Databases & ORM, DevOps & Cloud and Tools & Systems.
 */

import { useEffect, useRef } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';
import './Skills.css';

interface SkillItem {
  name: string;
  core?: boolean;
}

interface SkillCategory {
  id: string;
  labelKey: TranslationKey;
  items: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    labelKey: 'skillsCategoryFrontend',
    items: [
      { name: 'React', core: true },
      { name: 'TypeScript', core: true },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    labelKey: 'skillsCategoryBackend',
    items: [
      { name: 'Node.js', core: true },
      { name: 'Laravel' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'languages',
    labelKey: 'skillsCategoryLanguages',
    items: [{ name: 'Python' }, { name: 'Java' }, { name: 'C' }, { name: 'C++' }],
  },
  {
    id: 'databases',
    labelKey: 'skillsCategoryDatabases',
    items: [
      { name: 'PostgreSQL', core: true },
      { name: 'MySQL' },
      { name: 'SQL' },
      { name: 'Prisma' },
    ],
  },
  {
    id: 'devops',
    labelKey: 'skillsCategoryDevops',
    items: [
      { name: 'Docker' },
      { name: 'GitHub Actions' },
      { name: 'AWS' },
      { name: 'Azure' },
      { name: 'Terraform' },
    ],
  },
  {
    id: 'tools',
    labelKey: 'skillsCategoryTools',
    items: [
      { name: 'Linux' },
      { name: 'Kali Linux' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Cursor' },
      { name: 'pgAdmin' },
      { name: 'Postman' },
      { name: 'Trello' },
      { name: 'VS Code' },
      { name: 'Contiki OS' },
      { name: 'Cooja' },
    ],
  },
];

const CARD_MODIFIERS: Record<string, string> = {
  frontend: 'frontend',
  backend: 'backend',
  languages: 'languages',
  databases: 'databases',
  devops: 'devops',
  tools: 'tools',
};

const TECH_LOGOS: Record<string, string> = {
  React: 'react-original',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  HTML5: 'html5',
  CSS3: 'css3',
  'Tailwind CSS': 'tailwindcss',
  'Node.js': 'nodejs',
  Laravel: 'laravel',
  'REST APIs': '',
  Python: 'python',
  Java: 'java',
  C: 'c',
  'C++': 'cplusplus',
  PostgreSQL: 'postgresql',
  MySQL: 'mysql',
  SQL: 'mysql',
  Prisma: 'prisma',
  Docker: 'docker',
  'GitHub Actions': 'githubactions-original',
  AWS: 'amazonwebservices',
  Azure: 'azure',
  Terraform: 'hashicorp/terraform',
  Linux: 'linux',
  'Kali Linux': 'kali-linux',
  Git: 'git',
  GitHub: 'github',
  Cursor: '',
  pgAdmin: '',
  Postman: 'postman',
  Trello: 'trello',
  'VS Code': 'visualstudiocode',
  'Contiki OS': '',
  Cooja: '',
};

export default function Skills() {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    grid.querySelectorAll<HTMLElement>('.skills__card').forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const handleCardMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0.5;
    const py = rect.height > 0 ? (event.clientY - rect.top) / rect.height : 0.5;
    card.style.setProperty('--rx', `${(0.5 - py) * 6}deg`);
    card.style.setProperty('--ry', `${(px - 0.5) * 6}deg`);
    card.style.setProperty('--mx', `${px * 100}%`);
    card.style.setProperty('--my', `${py * 100}%`);
  };

  const handleCardMouseLeave = (event: ReactMouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="skills" className="skills">
      {/* Decorative background — halos, light beam, code symbols, rings, dots */}
      <div className="skills__halo skills__halo--accent" aria-hidden="true" />
      <div className="skills__halo skills__halo--primary" aria-hidden="true" />
      <div className="skills__halo skills__halo--dark" aria-hidden="true" />
      <div className="skills__beam" aria-hidden="true" />

      <div className="skills__code-symbol skills__code-symbol--1" aria-hidden="true">
        <svg viewBox="0 0 160 140" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M 16 124 L 16 30 Q 16 8 48 8 H 96" />
        </svg>
      </div>
      <div className="skills__code-symbol skills__code-symbol--2" aria-hidden="true">
        <svg viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="30" y="30" width="16" height="88" rx="8" />
          <rect x="58" y="30" width="16" height="88" rx="8" />
        </svg>
      </div>
      <div className="skills__code-symbol skills__code-symbol--3" aria-hidden="true">
        <svg viewBox="0 0 180 140" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="20" y1="30" x2="160" y2="30" />
          <line x1="20" y1="70" x2="160" y2="70" />
        </svg>
      </div>

      <div className="skills__rings" aria-hidden="true" />
      <div className="skills__dots" aria-hidden="true" />

      <div className="skills__container">
        <div className="skills__heading">
          <h2 className="skills__title">{t('skillsTitle')}</h2>

          <svg className="skills__title-underline" viewBox="0 0 120 12" fill="none" aria-hidden="true">
            <path
              d="M2 8 C 20 2, 40 14, 60 8 S 100 4, 118 8"
              stroke="var(--accent, #648574)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="skills__grid" ref={gridRef}>
          {SKILL_CATEGORIES.map((category, index) => {
            const modifier = CARD_MODIFIERS[category.id];

            return (
              <div
                key={category.id}
                className={modifier ? `skills__card skills__card--${modifier}` : 'skills__card'}
                style={{ '--i': index } as CSSProperties}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="skills__card-header">
                  <span className="skills__card-icon" aria-hidden="true">
                    {category.id === 'frontend' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <rect x="3" y="3" width="18" height="13" rx="2" />
                        <path d="M3 6h18" />
                      </svg>
                    )}
                    {category.id === 'backend' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <line x1="4" y1="6" x2="20" y2="6" />
                        <circle cx="9" cy="6" r="1.5" fill="currentColor" />
                        <line x1="4" y1="18" x2="20" y2="18" />
                        <circle cx="9" cy="18" r="1.5" fill="currentColor" />
                      </svg>
                    )}
                    {category.id === 'languages' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <polyline points="7 4 3 8 7 12" />
                        <polyline points="17 4 21 8 17 12" />
                      </svg>
                    )}
                    {category.id === 'databases' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <ellipse cx="12" cy="5" rx="8" ry="3" />
                        <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
                        <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
                      </svg>
                    )}
                    {category.id === 'devops' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="M7 18a4.5 4.5 0 0 1 0-9h10a4.5 4.5 0 0 1 0-9h6a3.5 3.5 0 0 1 3.5 3.5A5 5 0 0 1 7 18z" />
                      </svg>
                    )}
                    {category.id === 'tools' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="M9 5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4Z" />
                        <path d="M15 5a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4Z" />
                      </svg>
                    )}
                  </span>
                  <h3 className="skills__card-title">{t(category.labelKey)}</h3>
                </div>

                <ul className="skills__badges">
                  {category.items.map((item, badgeIndex) => {
                    const logoKey = TECH_LOGOS[item.name] ?? '';
                    return (
                      <li
                        key={item.name}
                        className="skills__badge"
                        style={{ '--badge-index': badgeIndex } as CSSProperties}
                      >
                        {logoKey ? (
                          <img
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${logoKey}/${logoKey}-original.svg`}
                            alt=""
                            className="skills__badge-logo"
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <span className="skills__badge-dot" aria-hidden="true" />
                        )}
                        <span className="skills__badge-name">{item.name}</span>
                        {item.core && <span className="skills__badge-core">{t('skillsCore')}</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
