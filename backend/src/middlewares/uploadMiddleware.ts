/**
 * Upload Middleware
 *
 * Re-exports configured Multer middleware for file upload routes.
 * Provides single-file and multi-file upload handlers.
 * Used by CV upload and image management endpoints.
 */

import { upload } from '../config/multer';

/** Middleware for uploading a single file (field name: "file") */
export const uploadSingle = upload.single('file');

/** Middleware for uploading multiple files (field name: "files", max 10) */
export const uploadMultiple = upload.array('files', 10);
