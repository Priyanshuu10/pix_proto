import { body, param, query } from 'express-validator';

export const couponIdValidator = [param('couponId').isMongoId().withMessage('Invalid coupon id')];

export const listCouponsValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('status').optional().isIn(['active', 'disabled', 'draft']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

export const createCouponValidator = [
  body('code').trim().isLength({ min: 2, max: 40 }).withMessage('code is required'),
  body('name').trim().isLength({ min: 2, max: 120 }).withMessage('name is required'),
  body('type').optional().isIn(['percentage', 'flat_amount', 'free_shipping', 'buy_x_get_y']),
  body('value').optional().isFloat({ min: 0 }),
  body('maxDiscount').optional().isFloat({ min: 0 }),
  body('minOrder').optional().isFloat({ min: 0 }),
  body('minItems').optional().isInt({ min: 0 }),
  body('categories').optional().isArray(),
  body('excludeSale').optional().isBoolean(),
  body('firstTimeOnly').optional().isBoolean(),
  body('totalLimit').optional().isInt({ min: 0 }),
  body('customerLimit').optional().isInt({ min: 0 }),
  body('startDate').optional().isISO8601().toDate(),
  body('endDate').optional().isISO8601().toDate(),
  body('isActive').optional().isBoolean(),
  body('status').optional().isIn(['active', 'disabled', 'draft']),
  body('buyX').optional().isInt({ min: 0 }),
  body('getY').optional().isInt({ min: 0 }),
];

export const updateCouponValidator = [
  ...couponIdValidator,
  body('code').optional().trim().isLength({ min: 2, max: 40 }),
  body('name').optional().trim().isLength({ min: 2, max: 120 }),
  body('type').optional().isIn(['percentage', 'flat_amount', 'free_shipping', 'buy_x_get_y']),
  body('value').optional().isFloat({ min: 0 }),
  body('maxDiscount').optional().isFloat({ min: 0 }),
  body('minOrder').optional().isFloat({ min: 0 }),
  body('minItems').optional().isInt({ min: 0 }),
  body('categories').optional().isArray(),
  body('excludeSale').optional().isBoolean(),
  body('firstTimeOnly').optional().isBoolean(),
  body('totalLimit').optional().isInt({ min: 0 }),
  body('customerLimit').optional().isInt({ min: 0 }),
  body('startDate').optional().isISO8601().toDate(),
  body('endDate').optional().isISO8601().toDate(),
  body('isActive').optional().isBoolean(),
  body('status').optional().isIn(['active', 'disabled', 'draft']),
  body('buyX').optional().isInt({ min: 0 }),
  body('getY').optional().isInt({ min: 0 }),
];

export const changeStatusValidator = [
  ...couponIdValidator,
  body('status').isIn(['active', 'disabled', 'draft']).withMessage('status must be active, disabled, or draft'),
];

export const validateCouponValidator = [
  body('code').trim().isLength({ min: 2, max: 40 }).withMessage('code is required'),
];

export default {
  couponIdValidator,
  listCouponsValidator,
  createCouponValidator,
  updateCouponValidator,
  changeStatusValidator,
  validateCouponValidator,
};
