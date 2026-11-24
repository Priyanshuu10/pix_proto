import { body, param, query } from 'express-validator';

export const transactionIdValidator = [param('transactionId').isMongoId().withMessage('Invalid transaction id')];

export const listTransactionsValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('method').optional().isIn(['cod', 'card', 'upi', 'netbanking', 'wallet']),
  query('status').optional().isIn(['pending', 'paid', 'failed', 'refunded', 'partial_refund']),
  query('gateway').optional().trim().isLength({ max: 50 }),
  query('from').optional().isISO8601().toDate(),
  query('to').optional().isISO8601().toDate(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

export const refundValidator = [
  ...transactionIdValidator,
  body('amount').isFloat({ min: 0 }).withMessage('amount must be a non-negative number'),
  body('reason').optional().trim().isLength({ max: 500 }),
  body('internalNote').optional().trim().isLength({ max: 500 }),
];

export default {
  transactionIdValidator,
  listTransactionsValidator,
  refundValidator,
};
