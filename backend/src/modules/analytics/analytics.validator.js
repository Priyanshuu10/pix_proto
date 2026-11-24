import { body, param, query } from 'express-validator';

export const analyticsQueryValidator = [
  query('from').optional().isISO8601().toDate(),
  query('to').optional().isISO8601().toDate(),
  query('metric').optional().isIn(['revenue', 'orders', 'customers']),
  query('interval').optional().isIn(['day', 'week', 'month']),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

export const customReportValidator = [
  body('metrics').isArray({ min: 1 }).withMessage('metrics must be a non-empty array'),
  body('dimension').optional().isIn(['day', 'week', 'month']),
  body('from').optional().isISO8601().toDate(),
  body('to').optional().isISO8601().toDate(),
];

export const reportIdValidator = [param('reportId').isString().isLength({ min: 1, max: 100 })];

export default {
  analyticsQueryValidator,
  customReportValidator,
  reportIdValidator,
};
