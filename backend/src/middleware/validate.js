import { validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';

/**
 * Runs after an array of express-validator chains. Collects all
 * validation failures into the standard error envelope's `details`
 * array instead of just the first one.
 */
export default function validate(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const details = errors.array().map((e) => ({
    field: e.path,
    message: e.msg,
  }));

  next(ApiError.validation('Validation failed', details));
}
