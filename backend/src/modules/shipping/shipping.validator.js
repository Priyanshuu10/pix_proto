import { body, param, query } from 'express-validator';

export const shippingIdValidator = [param('shippingId').isMongoId().withMessage('Invalid shipping id')];

export const listShippingValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('status').optional().isIn(['active', 'disabled', 'draft']),
  query('type').optional().isIn(['flat_rate', 'weight_based', 'price_based', 'free_shipping', 'local_pickup']),
  query('carrier').optional().trim().isLength({ max: 100 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

const shippingFields = () => [
  body('name').trim().isLength({ min: 2, max: 120 }).withMessage('name is required'),
  body('carrier').trim().isLength({ min: 2, max: 120 }).withMessage('carrier is required'),
  body('service').optional().trim().isLength({ max: 120 }),
  body('description').optional().trim().isLength({ max: 500 }),
  body('type').optional().isIn(['flat_rate', 'weight_based', 'price_based', 'free_shipping', 'local_pickup']),
  body('rateType').optional().isIn(['fixed', 'per_item', 'per_weight', 'percentage']),
  body('rate').optional().isFloat({ min: 0 }),
  body('minWeightGrams').optional().isFloat({ min: 0 }),
  body('maxWeightGrams').optional().isFloat({ min: 0 }),
  body('minOrderValue').optional().isFloat({ min: 0 }),
  body('maxOrderValue').optional().isFloat({ min: 0 }),
  body('zone').optional().trim().isLength({ max: 120 }),
  body('isActive').optional().isBoolean(),
  body('status').optional().isIn(['active', 'disabled', 'draft']),
];

export const createShippingValidator = [...shippingFields()];
export const updateShippingValidator = [...shippingIdValidator, ...shippingFields()];
export const changeShippingStatusValidator = [
  ...shippingIdValidator,
  body('status').isIn(['active', 'disabled', 'draft']).withMessage('status must be active, disabled, or draft'),
];

export default {
  shippingIdValidator,
  listShippingValidator,
  createShippingValidator,
  updateShippingValidator,
  changeShippingStatusValidator,
};
