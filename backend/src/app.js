import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';

import env from './config/env.js';
import logger from './config/logger.js';
import routes from './routes/index.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// Trust proxy (needed for correct rate-limiting/IP + secure cookies behind a reverse proxy)
app.set('trust proxy', 1);

// ---- Security headers ----
app.use(helmet());

// ---- CORS ----
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);

// ---- Body / cookie parsing ----
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser(env.cookie.secret));

// ---- Sanitize against NoSQL injection ----
app.use(mongoSanitize());

// ---- Compression ----
app.use(compression());

// ---- Request logging ----
const morganFormat = env.isProduction ? 'combined' : 'dev';
app.use(
  morgan(morganFormat, {
    stream: { write: (message) => logger.http?.(message.trim()) ?? logger.info(message.trim()) },
    skip: () => env.isTest,
  })
);

// ---- Global rate limiter ----
const globalLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many requests, please try again later.',
      details: [],
    },
  },
});
app.use(env.apiPrefix, globalLimiter);

// ---- Routes ----
app.use(env.apiPrefix, routes);

// ---- 404 + error handler (must be last) ----
app.use(notFound);
app.use(errorHandler);

export default app;
