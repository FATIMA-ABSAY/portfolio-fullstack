/**
 * Contact Section
 *
 * Two-column layout: contact presentation and information on the left,
 * the contact form on the right. The section sits on a warm ivory canvas
 * with a soft sage glow behind the contact form card.
 */

import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { SOCIAL_LINKS, CONTACT } from '@/constants/site';
import { contactService } from '@/services/contactService';
import { useInView } from '@/hooks/useInView';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/locales/en';
import './Contact.css';

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, TranslationKey>>;

const EMPTY_FORM: FormValues = { name: '', email: '', subject: '', message: '' };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_EMAIL = CONTACT.email;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'contactErrorFullName';
  }

  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'contactErrorEmail';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'contactErrorSubject';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'contactErrorMessage';
  }

  return errors;
}

export default function Contact() {
  const { t } = useTranslation();
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(true);
  const isSubmittingRef = useRef(false);

  const { ref: infoRef, inView: infoInView } = useInView<HTMLDivElement>(0.15);
  const { ref: formRef, inView: formInView } = useInView<HTMLDivElement>(0.15);

  const handleChange =
    (field: keyof FormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate submissions caused by multiple rapid clicks
    if (loading || isSubmittingRef.current) {
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    isSubmittingRef.current = true;
    setLoading(true);
    setServerError(null);

    try {
      const response = await contactService.submit({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      const delivered = response?.emailSent ?? true;
      setEmailSent(delivered);

      setSubmitted(true);
      setValues(EMPTY_FORM);
    } catch (error) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      setServerError(
        axiosError?.response?.data?.message ??
          'Unable to send the message right now. Please try again later.',
      );
    } finally {
      isSubmittingRef.current = false;
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues(EMPTY_FORM);
    setErrors({});
    setServerError(null);
    setEmailSent(true);
  };

  const fieldError = (field: keyof FormValues) => errors[field];

  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />

      <div className="contact__container">
        <div className="contact__grid">
          {/* Left column — availability, contact info and socials */}
          <div ref={infoRef} className={`contact__info${infoInView ? ' is-visible' : ''}`}>
            <h2 className="contact__title">{t('contactTitle')}</h2>

            <span className="contact__availability">
              <span className="contact__availability-dot" aria-hidden="true" />
              {t('contactAvailability')}
            </span>

            <div className="contact__info-cards">
              <a className="contact__info-card" href={`mailto:${CONTACT_EMAIL}`}>
                <span className="contact__info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span>
                  <span className="contact__info-label">{t('contactInfoEmail')}</span>
                  <span className="contact__info-value">{CONTACT_EMAIL}</span>
                </span>
              </a>

              <div className="contact__info-card">
                <span className="contact__info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  <span className="contact__info-label">{t('contactInfoLocation')}</span>
                  <span className="contact__info-value">{t('contactLocationValue')}</span>
                </span>
              </div>

              <div className="contact__info-card">
                <span className="contact__info-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span>
                  <span className="contact__info-label">{t('contactInfoResponseTime')}</span>
                  <span className="contact__info-value">{t('contactResponseTime')}</span>
                </span>
              </div>
            </div>

            <div className="contact__socials">
              <a
                className="contact__social"
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                aria-label={t('heroGithub')}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="contact__social-icon"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
              <a
                className="contact__social"
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={t('heroLinkedin')}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="contact__social-icon"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right column — glass contact form */}
          <div ref={formRef} className={`contact__form-column${formInView ? ' is-visible' : ''}`}>
            <div className="contact__form-card">
              {submitted ? (
                <div className="contact__success" role="status" aria-live="polite">
                  <span className="contact__success-icon" aria-hidden="true">
                    ✓
                  </span>
                  <h3 className="contact__success-title">{t('contactSuccessTitle')}</h3>
                  <p className="contact__success-text">
                    {t('contactSuccessText')}
                  </p>
                  {emailSent === false && (
                    <p className="contact__success-text">
                      {t('contactSuccessEmailNotDelivered')}
                    </p>
                  )}
                  <button type="button" className="contact__button" onClick={handleReset}>
                    {t('contactSendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="contact__form">
                  <div className="contact__row">
                    <div
                      className={`contact__field${fieldError('name') ? ' contact__field--error' : ''}`}
                    >
                      <label htmlFor="contact-name" className="contact__label">
                        {t('contactFieldFullName')}
                      </label>
                      <div className="contact__field-control">
                        <span className="contact__field-icon" aria-hidden="true">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </span>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={values.name}
                          onChange={handleChange('name')}
                          className="contact__input"
                          aria-describedby={fieldError('name') ? 'contact-name-error' : undefined}
                        />
                      </div>
                      {fieldError('name') && (
                        <p className="contact__error" id="contact-name-error">
                          {t(errors.name!)}
                        </p>
                      )}
                    </div>

                    <div
                      className={`contact__field${fieldError('email') ? ' contact__field--error' : ''}`}
                    >
                      <label htmlFor="contact-email" className="contact__label">
                        {t('contactFieldEmail')}
                      </label>
                      <div className="contact__field-control">
                        <span className="contact__field-icon" aria-hidden="true">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                          </svg>
                        </span>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={handleChange('email')}
                          className="contact__input"
                          aria-describedby={fieldError('email') ? 'contact-email-error' : undefined}
                        />
                      </div>
                      {fieldError('email') && (
                        <p className="contact__error" id="contact-email-error">
                          {t(errors.email!)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className={`contact__field${fieldError('subject') ? ' contact__field--error' : ''}`}
                  >
                    <label htmlFor="contact-subject" className="contact__label">
                      {t('contactFieldSubject')}
                    </label>
                    <div className="contact__field-control">
                      <span className="contact__field-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                          <circle cx="8.5" cy="8.5" r="1" fill="currentColor" />
                        </svg>
                      </span>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={handleChange('subject')}
                        className="contact__input"
                        aria-describedby={
                          fieldError('subject') ? 'contact-subject-error' : undefined
                        }
                      />
                    </div>
                    {fieldError('subject') && (
                      <p className="contact__error" id="contact-subject-error">
                        {t(errors.subject!)}
                      </p>
                    )}
                  </div>

                  <div
                    className={`contact__field${fieldError('message') ? ' contact__field--error' : ''}`}
                  >
                    <label htmlFor="contact-message" className="contact__label">
                      {t('contactFieldMessage')}
                    </label>
                    <div className="contact__field-control">
                      <span className="contact__field-icon contact__field--area" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M8 9a3 3 0 0 0 0 6h8a3 3 0 0 0 0-6h-6a3 3 0 0 0-3 3z" />
                          <path d="M21 12c0 4.97-5.13 10.27-11 11.73a1 1 0 0 1-.67-.01C10.13 22.27 5 16.97 5 12c0-4.97 5.13-10.27 11-11.73a1 1 0 0 1 .67 0z" />
                        </svg>
                      </span>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={handleChange('message')}
                        className="contact__input contact__input--area"
                        aria-describedby={
                          fieldError('message') ? 'contact-message-error' : undefined
                        }
                      />
                    </div>
                    {fieldError('message') && (
                      <p className="contact__error" id="contact-message-error">
                        {t(errors.message!)}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p className="contact__server-error" role="alert">
                      {t('contactServerError')}
                      {serverError !== 'Unable to send the message right now. Please try again later.' && (
                        <> {serverError}</>
                      )}
                    </p>
                  )}

                  <button type="submit" className="contact__submit" disabled={loading}>
                    {loading ? (
                      <span className="contact__submit-spinner" aria-hidden="true" />
                    ) : (
                      <svg
                        className="contact__submit-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    )}
                    {loading ? t('contactSending') : t('contactSendMessage')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
