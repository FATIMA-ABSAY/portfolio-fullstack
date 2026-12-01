/**
 * Project Modal
 *
 * Accessible dialog that displays the details of a portfolio project:
 * image, description, project overview, key features and technologies.
 */

import { useEffect, useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';

export type Project = {
  id?: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
  category?: string;
  overview?: string;
  keyFeatures?: string[];
  glow?: string;
};

export const PROJECT_TEXT_KEYS: Record<
  string,
  {
    category?: TranslationKey;
    description?: TranslationKey;
    overview?: TranslationKey;
    features?: TranslationKey[];
  }
> = {
  radiology: {
    category: 'projectRadiologyCategory',
    description: 'projectRadiologyDescription',
    overview: 'projectRadiologyOverview',
    features: [
      'projectRadiologyFeature1',
      'projectRadiologyFeature2',
      'projectRadiologyFeature3',
      'projectRadiologyFeature4',
      'projectRadiologyFeature5',
      'projectRadiologyFeature6',
    ],
  },
  stabel: {
    category: 'projectStabelCategory',
    description: 'projectStabelDescription',
    overview: 'projectStabelOverview',
    features: ['projectStabelFeature1'],
  },
  smartParking: {
    category: 'projectSmartParkingCategory',
    description: 'projectSmartParkingDescription',
    overview: 'projectSmartParkingOverview',
    features: [
      'projectSmartParkingFeature1',
      'projectSmartParkingFeature2',
      'projectSmartParkingFeature3',
      'projectSmartParkingFeature4',
      'projectSmartParkingFeature5',
    ],
  },
};

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useTranslation();
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setClosing(true);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  if (!project) return null;

  const projectText = project.id ? PROJECT_TEXT_KEYS[project.id] : undefined;

  const requestClose = () => setClosing(true);

  const handleAnimationEnd = () => {
    if (closing) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="projects-modal-overlay absolute inset-0 bg-dark/60 backdrop-blur-sm"
        onClick={requestClose}
        aria-hidden="true"
      />

      <div
        className={`projects-modal projects-modal-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card shadow-2xl ${closing ? 'projects-modal-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onAnimationEnd={handleAnimationEnd}
      >
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            className="h-56 w-full rounded-t-2xl object-cover sm:h-64"
          />
        )}

        <div className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-dark">{project.title}</h3>
          <p className="mt-3 text-text">{projectText?.description ? t(projectText.description) : project.description}</p>

          {project.overview && (
            <div className="mt-6">
              <h4 className="font-display text-lg font-bold text-dark">{t('projectOverview')}</h4>
              <p className="mt-2 text-text">{projectText?.overview ? t(projectText.overview) : project.overview}</p>
            </div>
          )}

          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="mt-6">
              <h4 className="font-display text-lg font-bold text-dark">{t('projectKeyFeatures')}</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-text">
                {project.keyFeatures.map((feature, index) => (
                  <li key={feature}>{projectText?.features?.[index] ? t(projectText.features[index]) : feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6">
            <h4 className="font-display text-lg font-bold text-dark">{t('projectsTechnologiesLabel')}</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-soft px-4 py-2 text-sm font-medium text-primary"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={requestClose}
          aria-label={t('projectsClose')}
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft text-primary shadow-sm transition-colors duration-300 hover:bg-primary/10"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
