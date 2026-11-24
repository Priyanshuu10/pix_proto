import { body, param, query } from 'express-validator';

export const accountIdValidator = [param('accountId').isMongoId().withMessage('Invalid instagram account id')];

export const listInstagramValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('status').optional().isIn(['connected', 'disconnected']),
  query('username').optional().trim().isLength({ max: 100 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

const instagramFields = () => [
  body('instagramId').trim().isLength({ min: 2, max: 200 }).withMessage('instagramId is required'),
  body('username').trim().isLength({ min: 2, max: 100 }).withMessage('username is required'),
  body('accessToken').trim().isLength({ min: 10 }).withMessage('accessToken is required'),
  body('displayName').optional().trim().isLength({ max: 200 }),
  body('refreshToken').optional().trim().isLength({ max: 500 }),
  body('tokenExpiresAt').optional().isISO8601().toDate(),
  body('profilePicture').optional().trim().isURL().withMessage('profilePicture must be a valid URL'),
  body('status').optional().isIn(['connected', 'disconnected']),
];

export const createInstagramValidator = [...instagramFields()];
export const updateInstagramValidator = [...accountIdValidator, ...instagramFields()];

export default {
  accountIdValidator,
  listInstagramValidator,
  createInstagramValidator,
  updateInstagramValidator,
};
