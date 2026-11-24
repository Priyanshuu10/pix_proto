import mongoose from 'mongoose';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { ERROR_CODES } from '../constants/errorCodes.js';
import env from '../config/env.js';
import logger from '../config/logger.js';

/**
 * Normalizes any thrown error (ApiError, Mongoose errors, JWT errors,
 * Multer errors, or unexpected errors) into a single ApiError shape
 * so the response envelope is always consistent.
 */
function normalizeError(err) {
  if (err instanceof ApiError) return err;

  // Mongoose validation error
  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return ApiError.validation('Validation failed', details);
  }

  // Mongoose invalid ObjectId / cast error
  if (err instanceof mongoose.Error.CastError) {
    return ApiError.badRequest(`Invalid value for field '${err.path}'`, [
      { field: err.path, message: `Invalid ${err.kind}` },
    ]);
  }

  // Mongo duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return new ApiError(
      HTTP_STATUS.CONFLICT,
      `Duplicate value for '${field}'`,
      ERROR_CODES.DUPLICATE_KEY,
      [{ field, message: `${field} already exists` }]
    );
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return ApiError.unauthorized('Invalid authentication token', ERROR_CODES.TOKEN_INVALID);
  }
  if (err.name === 'TokenExpiredError') {
    return ApiError.unauthorized('Authentication token has expired', ERROR_CODES.TOKEN_EXPIRED);
  }

  // Multer upload errors
  if (err.name === 'MulterError') {
    return ApiError.badRequest(err.message, [], ERROR_CODES.BAD_REQUEST);
  }

  // Fallback: unexpected/programmer error
  return ApiError.internal(env.isProduction ? 'Something went wrong' : err.message);
}

// eslint-disable-next-line no-unused-vars
export default function errorHandler(err, req, res, next) {
  const apiError = normalizeError(err);

  if (apiError.statusCode >= 500) {
    logger.error(`${req.method} ${req.originalUrl} -> ${apiError.message}`, {
      stack: err.stack,
    });
  } else {
    logger.warn(`${req.method} ${req.originalUrl} -> ${apiError.statusCode} ${apiError.message}`);
  }

  res.status(apiError.statusCode).json({
    success: false,
    error: {
      code: apiError.code,
      message: apiError.message,
      details: apiError.details || [],
    },
  });
}
