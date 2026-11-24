import { body, param, query } from 'express-validator';

export const customerIdValidator = [param('customerId').isMongoId().withMessage('Invalid customer id')];

export const listCustomersValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('status').optional().isIn(['active', 'blocked']),
  query('sort').optional().isIn(['createdAt:desc', 'createdAt:asc', 'name:asc', 'name:desc', 'totalSpent:asc', 'totalSpent:desc']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

export const updateStatusValidator = [
  ...customerIdValidator,
  body('status').isIn(['active', 'blocked']).withMessage('status must be active or blocked'),
  body('reason').optional().trim().isLength({ max: 500 }),
];

export const addressValidator = [
  ...customerIdValidator,
  body('fullName').optional().trim().isLength({ max: 80 }),
  body('phone').optional().trim().isLength({ max: 20 }),
  body('addressLine1').optional().trim().isLength({ max: 200 }),
  body('addressLine2').optional().trim().isLength({ max: 200 }),
  body('city').optional().trim().isLength({ max: 100 }),
  body('state').optional().trim().isLength({ max: 100 }),
  body('postalCode').optional().trim().isLength({ max: 20 }),
  body('country').optional().trim().isLength({ max: 100 }),
  body('isDefault').optional().isBoolean(),
];

export const noteValidator = [
  ...customerIdValidator,
  body('text').trim().isLength({ min: 1, max: 1000 }).withMessage('text is required'),
];

export const emailValidator = [
  ...customerIdValidator,
  body('subject').optional().trim().isLength({ max: 200 }),
  body('body').optional().trim().isLength({ max: 5000 }),
];

export default {
  customerIdValidator,
  listCustomersValidator,
  updateStatusValidator,
  addressValidator,
  noteValidator,
  emailValidator,
};
