/**
 * Rate Limiter Middleware
 *
 * Basic in-memory rate limiter for public endpoints (e.g. contact form submissions).
 * Limits the number of requests allowed per IP within a time window.
 * Keeps an in-memory store — suitable for single-instance deployments; swap for
 * a shared store (e.g. Redis) when running multiple backend instances.
 */

import { Request, Response, NextFunction } from 'express';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5; // max submissions per IP per window

const hits = new Map<string, RateLimitEntry>();

/** Periodically cleans up expired entries to avoid unbounded memory growth. */
const cleanup = () => {
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) {
      hits.delete(key);
    }
  }
};

setInterval(cleanup, 10 * 60 * 1000).unref();

export const contactRateLimiter = (req: Request, res: Response, next: NextFunction): void => {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }

  if (entry.count >= MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil((entry.resetAt - now) / 1000);
    res.status(429);
    res.setHeader('Retry-After', String(retryAfterSeconds));
    res.json({
      success: false,
      message: 'Too many messages sent. Please try again later.',
    });
    return;
  }

  entry.count += 1;
  next();
};
