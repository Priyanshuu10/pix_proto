import { body, param, query } from 'express-validator';

export const pageIdValidator = [param('pageId').isMongoId().withMessage('Invalid page id')];

export const listPagesValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('status').optional().isIn(['published', 'draft', 'archived']),
  query('pageType').optional().isIn(['page', 'block', 'banner', 'section']),
  query('slug').optional().trim().isLength({ max: 100 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

const pageFields = () => [
  body('title').trim().isLength({ min: 2, max: 200 }).withMessage('title is required'),
  body('slug').trim().isLength({ min: 2, max: 200 }).withMessage('slug is required'),
  body('description').optional().trim().isLength({ max: 500 }),
  body('content').optional().trim(),
  body('pageType').optional().isIn(['page', 'block', 'banner', 'section']),
  body('status').optional().isIn(['published', 'draft', 'archived']),
  body('isHomePage').optional().isBoolean(),
  body('metaTitle').optional().trim().isLength({ max: 200 }),
  body('metaDescription').optional().trim().isLength({ max: 300 }),
  body('seoKeywords').optional().isArray(),
];

export const createPageValidator = [...pageFields()];
export const updatePageValidator = [...pageIdValidator, ...pageFields()];

export default {
  pageIdValidator,
  listPagesValidator,
  createPageValidator,
  updatePageValidator,
};
