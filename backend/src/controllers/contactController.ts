/**
 * Contact Controller
 *
 * Handles contact form submissions from portfolio visitors.
 * Public route: submit contact form. Admin route: list and mark as read.
 */

import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { contactService } from '../services/contactService';
import { validateContactSubmission } from '../validators/contactValidator';

export const submitContact = asyncHandler(async (req: Request, res: Response) => {
  const validation = validateContactSubmission(req.body);

  if (!validation.valid) {
    throw new ApiError(400, 'Validation failed', validation.errors);
  }

  const { name, email, subject, message } = req.body as {
    name: string;
    email: string;
    subject: string;
    message: string;
  };

  const contact = await contactService.submit({
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  });

  const { contact: savedContact, emailSent } = contact;

  res.status(201).json({
    success: true,
    message: emailSent ? 'Message sent successfully' : 'Message saved successfully',
    data: { ...savedContact, emailSent },
    emailSent,
  });
});

export const getAllContacts = asyncHandler(async (_req: Request, res: Response) => {
  const contacts = await contactService.getAll();

  res.status(200).json({
    success: true,
    message: 'Contacts retrieved successfully',
    data: contacts,
  });
});

export const getContact = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const contact = await contactService.getById(id);

  res.status(200).json({
    success: true,
    message: 'Contact retrieved successfully',
    data: contact,
  });
});

export const markContactAsRead = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const contact = await contactService.markAsRead(id);

  res.status(200).json({
    success: true,
    message: 'Message marked as read',
    data: contact,
  });
});

export const deleteContact = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  await contactService.delete(id);

  res.status(200).json({
    success: true,
    message: 'Contact deleted successfully',
  });
});
