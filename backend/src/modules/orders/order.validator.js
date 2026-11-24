import { body, param, query } from 'express-validator';

export const orderIdValidator = [param('orderId').isMongoId().withMessage('Invalid order id')];

export const listOrdersValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('status').optional().isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']),
  query('paymentMethod').optional().isIn(['cod', 'card', 'upi', 'netbanking', 'wallet']),
  query('paymentStatus').optional().isIn(['pending', 'paid', 'failed', 'refunded', 'partial_refund']),
  query('from').optional().isISO8601().toDate(),
  query('to').optional().isISO8601().toDate(),
  query('sort').optional().isIn(['createdAt:desc', 'createdAt:asc', 'total:asc', 'total:desc', 'status:asc', 'status:desc']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

export const changeStatusValidator = [
  ...orderIdValidator,
  body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']).withMessage('status is invalid'),
  body('note').optional().trim().isLength({ max: 500 }),
];

export const bulkStatusValidator = [
  body('ids').isArray({ min: 1 }).withMessage('ids must be a non-empty array'),
  body('ids.*').isMongoId().withMessage('Each id must be a valid order id'),
  body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']).withMessage('status is invalid'),
];

export const cancelOrderValidator = [
  ...orderIdValidator,
  body('reason').optional().trim().isLength({ max: 500 }),
  body('restock').optional().isBoolean(),
];

export const refundOrderValidator = [
  ...orderIdValidator,
  body('amount').isFloat({ min: 0 }).withMessage('amount must be a non-negative number'),
  body('reason').optional().trim().isLength({ max: 500 }),
];

export const trackingValidator = [
  ...orderIdValidator,
  body('partnerId').optional().trim().isLength({ max: 80 }),
  body('trackingId').optional().trim().isLength({ max: 120 }),
];

export const sendTrackingValidator = [
  ...orderIdValidator,
  body('channels').isArray({ min: 1 }).withMessage('channels must be a non-empty array'),
  body('channels.*').isIn(['sms', 'email']),
];

export const addNoteValidator = [
  ...orderIdValidator,
  body('text').trim().isLength({ min: 1, max: 1000 }).withMessage('text is required'),
];

export default {
  orderIdValidator,
  listOrdersValidator,
  changeStatusValidator,
  bulkStatusValidator,
  cancelOrderValidator,
  refundOrderValidator,
  trackingValidator,
  sendTrackingValidator,
  addNoteValidator,
};
