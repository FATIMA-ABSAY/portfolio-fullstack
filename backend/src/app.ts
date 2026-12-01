/**
 * Express Application Configuration
 *
 * Creates and configures the Express application instance.
 * Registers global middleware, API routes, and error handling.
 * Separated from server startup for testability.
 */

import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import routes from './routes';
import { requestLogger } from './middlewares/requestLogger';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

/** Parse JSON request bodies */
app.use(express.json());

/** Parse URL-encoded request bodies */
app.use(express.urlencoded({ extended: true }));

/** Enable CORS for frontend origin */
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  }),
);

/** Log all incoming HTTP requests */
app.use(requestLogger);

/** Serve uploaded files statically */
app.use('/uploads', express.static(env.uploadDir));

/** Mount all API routes */
app.use(routes);

/** Global error handler — must be registered last */
app.use(errorHandler);

export default app;
