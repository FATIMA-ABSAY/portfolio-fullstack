/**
 * Multer Upload Configuration
 *
 * Configures file upload handling for CV and image uploads.
 * Defines storage destination, filename strategy, and file filters.
 * Used by upload middleware for admin file management.
 */

import multer from 'multer';
import path from 'path';
import { env } from './env';

/** Disk storage configuration for uploaded files */
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, env.uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

/** Allowed MIME types for file uploads */
const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

/** File filter to validate upload types */
const fileFilter: multer.Options['fileFilter'] = (_req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, WebP, and PDF are allowed.'));
  }
};

/** Configured Multer instance for file uploads */
export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: env.uploadMaxSize },
});
