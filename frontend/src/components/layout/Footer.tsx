/**
 * Footer Component
 *
 * Site footer of the single-page portfolio.
 * Dark warm background with sage accents, social links and admin entry.
 */

import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { SITE, SOCIAL_LINKS } from '@/constants/site';
import { useTranslation } from '@/hooks/useTranslation';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="mt-auto border-t border-border bg-dark">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-sm text-soft">
            © {currentYear} {SITE.name}. {t('footerCopyright')}
          </p>

          <div className="flex items-center gap-6">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-soft transition-colors duration-200 hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-soft transition-colors duration-200 hover:text-accent"
            >
              LinkedIn
            </a>
            <Link
              to={ROUTES.ADMIN.LOGIN}
              className="text-sm text-soft transition-colors duration-200 hover:text-accent"
            >
              {t('footerAdmin')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
