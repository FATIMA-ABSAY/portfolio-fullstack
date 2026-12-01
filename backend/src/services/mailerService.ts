/**
 * Mailer Service
 *
 * Handles email notifications for portfolio contact form submissions
 * using the Resend email API.
 * The API key and sender/recipient addresses are provided through environment variables.
 * Called by contactService — does not interact with HTTP directly.
 */

import { env } from '../config/env';
import { logger } from '../utils/logger';

export interface ContactNotificationData {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Submission date captured when the message was persisted */
  sentAt: Date;
}

interface ResendErrorResponse {
  message?: string;
}

/** Builds a professional, clean HTML email template for contact notifications. */
const buildEmailHtml = (data: ContactNotificationData): string => {
  const submittedAt = data.sentAt.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const escapeHtml = (value: string): string =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message);

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.06);">
            <!-- Header -->
            <tr>
              <td style="background-color:#263A35;padding:24px 32px;">
                <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">Portfolio Contact</h1>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:32px;">
                <h2 style="margin:0 0 16px;color:#263A35;font-size:22px;font-weight:700;">New message from ${safeName}</h2>
                <p style="margin:0 0 24px;color:#52525b;font-size:15px;line-height:1.6;">
                  You received a new message through the contact form of the portfolio.
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                  <tr>
                    <td style="padding:8px 0;border-bottom:1px solid #e4e4e7;font-size:14px;">
                      <span style="font-weight:600;color:#71717a;">Name:</span>
                      <span style="color:#18181b;">${safeName}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;border-bottom:1px solid #e4e4e7;font-size:14px;">
                      <span style="font-weight:600;color:#71717a;">Email:</span>
                      <span style="color:#18181b;">${safeEmail}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;border-bottom:1px solid #e4e4e7;font-size:14px;">
                      <span style="font-weight:600;color:#71717a;">Subject:</span>
                      <span style="color:#18181b;">${safeSubject}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:14px;">
                      <span style="font-weight:600;color:#71717a;">Message:</span>
                      <span style="color:#18181b;">${safeMessage}</span>
                    </td>
                  </tr>
                </table>

                <p style="margin:0 0 8px;color:#71717a;font-size:13px;">
                  Submitted at: ${submittedAt}
                </p>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="background-color:#f9fafb;padding:20px 32px;border-top:1px solid #e4e4e7;">
                <a href="${env.adminDashboardUrl}" style="color:#4E6D5E;font-size:14px;font-weight:600;">View in Admin Dashboard</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Helvetica,Arial,sans-serif;">
    <div style="max-width:560px;margin:0 auto;padding:32px 16px;">
      <h2 style="color:#263A35;font-size:20px;">New message: ${safeSubject}</h2>
      <p style="color:#52525b;font-size:15px;line-height:1.6;">From: ${safeName} (${safeEmail})</p>
      <p style="color:#18181b;font-size:15px;line-height:1.6;white-space:pre-line;">${safeMessage}</p>
      <p style="color:#71717a;font-size:13px;">Submitted at: ${submittedAt}</p>
    </div>
  </body>
</html>`;
};

/**
 * Sends a contact notification email to the configured recipient
 * using the Resend email API.
 */
export const sendContactNotification = async (data: ContactNotificationData): Promise<void> => {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.resendApiKey}`,
    },
    body: JSON.stringify({
      from: env.resendFrom,
      to: [env.contactEmail],
      replyTo: data.email,
      subject: `Portfolio contact: ${data.subject}`,
      text: [
        'You received a new contact form submission.',
        '',
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${data.subject}`,
        `Message: ${data.message}`,
        `Received at: ${data.sentAt.toISOString()}`,
      ].join('\n'),
      html: buildEmailHtml(data),
    }),
  });

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as ResendErrorResponse | null;
    throw new Error(
      errorBody?.message || `Failed to send contact notification email (${response.status})`,
    );
  }
};

export default { sendContactNotification };
