/**
 * Contact Service
 *
 * Business logic layer for contact form submissions.
 * Handles contact creation and admin read status management.
 * Called by contactController — does not interact with HTTP directly.
 */

import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';
import { contactRepository } from '../repositories/contactRepository';
import { sendContactNotification } from './mailerService';

export interface ContactSubmissionData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const contactService = {
  submit: async (data: ContactSubmissionData) => {
    // Persist the contact message first (priority).
    const contact = await contactRepository.create(data);

    // Send the notification email — best effort, must not lose the saved message.
    let emailSent = false;

    try {
      await sendContactNotification({ ...data, sentAt: contact.createdAt });
      emailSent = true;
    } catch (error) {
      logger.error('Failed to send contact notification email', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }

    return { contact, emailSent };
  },

  getAll: async () => {
    return contactRepository.findAll();
  },

  getById: async (id: string) => {
    const contact = await contactRepository.findById(id).catch(() => null);

    if (!contact) {
      throw new ApiError(404, 'Contact not found');
    }

    return contact;
  },

  markAsRead: async (id: string) => {
    const contact = await contactRepository.markAsRead(id).catch(() => null);

    if (!contact) {
      throw new ApiError(404, 'Contact not found');
    }

    return contact;
  },

  delete: async (id: string) => {
    const contact = await contactRepository.delete(id).catch(() => null);

    if (!contact) {
      throw new ApiError(404, 'Contact not found');
    }

    return contact;
  },
};
