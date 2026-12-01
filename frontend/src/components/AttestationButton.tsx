/**
 * AttestationButton Component
 *
 * Opens an attestation file (PDF or image) in an accessible modal viewer.
 * Renders nothing when no attestation file is provided.
 */

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from '@/hooks/useTranslation';
import './AttestationButton.css';

type AttestationButtonProps = {
  file?: string;
  title: string;
  label?: string;
};

const isPdfFile = (file?: string): boolean => Boolean(file && file.toLowerCase().endsWith('.pdf'));

export default function AttestationButton({ file, title, label = 'View attestation' }: AttestationButtonProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const requestClose = () => setClosing(true);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setClosing(true);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!closing) {
      return;
    }

    const timer = window.setTimeout(() => {
      setClosing(false);
      setOpen(false);
      triggerRef.current?.focus();
    }, 300);

    return () => window.clearTimeout(timer);
  }, [closing]);

  const handleOpen = () => {
    setClosing(false);
    setOpen(true);
  };

  if (!file) {
    return null;
  }

  const modal = open ? (
    createPortal(
      <div className="attestation-modal-overlay" onClick={requestClose}>
        <div
          className={`attestation-modal${closing ? ' attestation-modal--closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="attestation-modal__header">
            <h3 className="attestation-modal__title">{title}</h3>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={requestClose}
              className="attestation-modal__close"
              aria-label={t('experienceAttestationClose')}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="attestation-modal__body">
            {isPdfFile(file) ? (
              <iframe src={file} title={title} className="attestation-modal__content" />
            ) : (
              <img src={file} alt={title} className="attestation-modal__content" />
            )}
          </div>

          <div className="attestation-modal__footer">
            <a href={file} download className="attestation-modal__download">
              {t('experienceAttestationDownload')}
            </a>
            <a href={file} target="_blank" rel="noreferrer" className="attestation-modal__open">
              {t('experienceAttestationOpen')}
            </a>
          </div>
        </div>
      </div>,
      document.body,
    )
  ) : null;

  return (
    <>
      <button ref={triggerRef} type="button" onClick={handleOpen} className="attestation-button">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M9 12h3.75M8.25 10.5h.008v.008H8.25V10.5Zm9-.75H7.875c-.621 0-1.125.504-1.125 1.125v10.5c0 .621.504 1.125 1.125 1.125h8.25c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125Z" />
          <path d="M12 7.5V3.75c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-3.75Z" />
        </svg>
        <span>{label}</span>
      </button>
      {modal}
    </>
  );
}
