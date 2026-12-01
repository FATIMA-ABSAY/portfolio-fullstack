/**
 * Not Implemented Response Helper
 *
 * Standard placeholder response used by all unimplemented controllers.
 * Returns HTTP 501 with a consistent JSON message for junior developers.
 */

import { Response } from 'express';

export const notImplemented = (res: Response): void => {
  res.status(501).json({ message: 'Not implemented yet' });
};
