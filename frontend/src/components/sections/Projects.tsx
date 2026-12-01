/**
 * Projects Section
 *
 * Displays the portfolio projects with a minimalist horizontal layout:
 * project information on the left, project image on the right.
 * Renders a clean empty state while no project data is available.
 */

import { useEffect, useRef, useState } from 'react';
import ProjectModal, { PROJECT_TEXT_KEYS, type Project } from '@/components/shared/ProjectModal';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';
import './Projects.css';

const PROJECT_TITLE_KEYS: Record<string, TranslationKey> = {
  radiology: 'projectRadiologyTitle',
  stabel: 'projectStabelTitle',
  smartParking: 'projectSmartParkingTitle',
};

const PROJECTS: Project[] = [
  {
    id: 'radiology',
    title: 'Radiology Patient Management System',
    description:
      'A Python application developed to simplify the management of radiology patient records and examination results. It records medical examinations and their scheduled result collection dates, then automatically generates a daily list of patients expected to collect their results.',
    technologies: ['Python'],
    image: '/images/Radio.png',
    category: 'Python Application',
    glow: '#648574',
    overview:
      'A patient record management application designed for a radiology department. It allows staff to register radiological examinations and manage the scheduled dates for patients to collect their results.',
    keyFeatures: [
      'Registration of patient examinations.',
      'Tracking of scheduled result collection dates.',
      'Automatic generation of a daily list of patients expected to collect their results.',
      'Preparation of examination results in advance.',
      'Improved organization of the radiology department.',
      'Reduced waiting times and overcrowding.',
    ],
  },
  {
    id: 'stabel',
    title: 'STABEL DIGITAL — Corporate Website',
    description:
      'Development of a modern corporate website showcasing STABEL DIGITAL, its digital services, projects, and company information. Developed as part of my Full Stack Development internship at STABEL DIGITAL.',
    technologies: ['React', 'TypeScript', 'Express.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    image: '/images/stabel.png',
    category: 'Corporate Website',
    overview:
      'Development of a professional website presenting STABEL DIGITAL digital services, projects, and corporate information through a modern and user-friendly interface. This project was carried out during my Full Stack Development internship.',
    keyFeatures: [
      "Presentation of the company's digital services, projects, and information through a modern web interface.",
    ],
  },
  {
    id: 'smartParking',
    title: 'Smart Parking Simulation',
    description:
      'An academic project focused on simulating an intelligent parking system using wireless sensor networks. The simulation explores how IoT sensor nodes can detect parking space occupancy and communicate information across the network. The project was developed and simulated using Contiki OS and Cooja, with the RPL routing protocol and C programming language.',
    technologies: ['Contiki OS', 'Cooja Simulator', 'C', 'RPL Protocol', 'IoT', 'Wireless Sensor Networks (WSN)'],
    image: '/images/SmartParc.png',
    category: 'Academic Project',
    glow: '#648574',
    overview:
      'Simulation of a smart parking system using wireless sensor networks, where sensor nodes monitor parking space availability and communicate through an IoT network. The project focuses on sensor communication, network topology, and routing using RPL within the Contiki/Cooja simulation environment.',
    keyFeatures: [
      'Simulation of a smart parking system.',
      'Parking space monitoring using sensor nodes.',
      'Wireless communication between IoT nodes.',
      'Network routing using the RPL protocol.',
      'Network topology visualization and simulation in Cooja.',
    ],
  },
];

export default function Projects() {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const selectedProjectForModal = selectedProject
    ? {
        ...selectedProject,
        title:
          selectedProject.id && PROJECT_TITLE_KEYS[selectedProject.id]
            ? t(PROJECT_TITLE_KEYS[selectedProject.id])
            : selectedProject.title,
      }
    : null;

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

    grid.querySelectorAll<HTMLElement>('.projects-card').forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects">
      <div className="projects__container">
        <div className="projects__heading">
          <h2 className="projects__title">{t('projectsTitle')}</h2>

          <svg className="projects__title-underline" viewBox="0 0 120 12" fill="none" aria-hidden="true">
            <path
              d="M2 8 C 20 2, 40 14, 60 8 S 100 4, 118 8"
              stroke="var(--accent, #648574)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {PROJECTS.length > 0 ? (
          <div className="mt-14 flex flex-col gap-16" ref={gridRef}>
            {PROJECTS.map((project, index) => {
              const projectText = project.id ? PROJECT_TEXT_KEYS[project.id] : undefined;
              const projectTitleKey = project.id ? PROJECT_TITLE_KEYS[project.id] : undefined;
              const projectTitle = projectTitleKey ? t(projectTitleKey) : project.title;

              return (
              <article
                key={project.title}
                className="projects-card group relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12"
              >
                {project.image && (
                  <div
                    className={`order-1 group relative aspect-[16/10] overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_20px_50px_rgba(26,14,6,0.12)] lg:col-span-7 ${
                      index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className="projects-card__glow"
                      style={{ '--glow': project.glow } as React.CSSProperties}
                      aria-hidden="true"
                    />

                    <img
                      src={project.image}
                      alt={projectTitle}
                      className="projects-card__image"
                      loading="lazy"
                    />
                  </div>
                )}

                <div
                  className={`order-2 flex flex-col p-6 lg:col-span-5 lg:p-8 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="relative">
                    <span className="projects-card__number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="relative z-10">
                      {project.category && (
                        <span className="mt-1 rounded-full border border-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                          {projectText?.category ? t(projectText.category) : project.category}
                        </span>
                      )}

                      <h3 className="mt-2 font-display text-3xl font-bold text-dark lg:text-4xl">{projectTitle}</h3>
                    </div>
                  </div>

                  <div className="projects-accent mt-3" />

                  <p className="mt-3 leading-relaxed line-clamp-4 projects-card__description">
                    {projectText?.description ? t(projectText.description) : project.description}
                  </p>

                  {project.technologies && project.technologies.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={t('projectsTechnologiesLabel')}>
                      {project.technologies.slice(0, 4).map((technology) => (
                        <li key={technology} className="projects-card__tag">
                          {technology}
                        </li>
                      ))}

                      {project.technologies.length > 4 && (
                        <li className="rounded-md border border-border bg-card px-2 py-1 text-xs font-medium text-text">
                          +{project.technologies.length - 4}
                        </li>
                      )}
                    </ul>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-[16px] font-semibold text-white transition-all duration-300 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t('projectsViewDetails')}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-sm sm:p-12">
            <h3 className="font-display text-2xl font-bold text-dark">{t('projectsEmptyTitle')}</h3>

            <p className="mt-4 text-text-muted">{t('projectsEmptyDescription')}</p>
          </div>
        )}
      </div>

      {selectedProjectForModal && <ProjectModal project={selectedProjectForModal} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
