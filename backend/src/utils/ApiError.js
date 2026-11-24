import { HTTP_STATUS } from '../constants/httpStatus.js';
import { ERROR_CODES } from '../constants/errorCodes.js';

/**
 * Standard application error. Thrown from services/controllers and
 * caught by the global error handler, which maps it to the
 * project-wide { success: false, error: { code, message, details } } envelope.
 */
class ApiError extends Error {
  constructor(
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message = 'Something went wrong',
    code = ERROR_CODES.INTERNAL_ERROR,
    details = []
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = 'Bad request', details = [], code = ERROR_CODES.BAD_REQUEST) {
    return new ApiError(HTTP_STATUS.BAD_REQUEST, message, code, details);
  }

  static unauthorized(message = 'Unauthorized', code = ERROR_CODES.UNAUTHORIZED) {
    return new ApiError(HTTP_STATUS.UNAUTHORIZED, message, code);
  }

  static forbidden(message = 'Forbidden', code = ERROR_CODES.FORBIDDEN) {
    return new ApiError(HTTP_STATUS.FORBIDDEN, message, code);
  }

  static notFound(message = 'Resource not found', code = ERROR_CODES.NOT_FOUND) {
    return new ApiError(HTTP_STATUS.NOT_FOUND, message, code);
  }

  static conflict(message = 'Conflict', code = ERROR_CODES.CONFLICT) {
    return new ApiError(HTTP_STATUS.CONFLICT, message, code);
  }

  static validation(message = 'Validation failed', details = []) {
    return new ApiError(HTTP_STATUS.UNPROCESSABLE_ENTITY, message, ERROR_CODES.VALIDATION_ERROR, details);
  }

  static internal(message = 'Internal server error') {
    return new ApiError(HTTP_STATUS.INTERNAL_SERVER_ERROR, message, ERROR_CODES.INTERNAL_ERROR);
  }
}

export default ApiError;
