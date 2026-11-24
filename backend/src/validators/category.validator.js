import { body, param, query } from 'express-validator';

export const categoryIdValidator = [param('id').isMongoId().withMessage('Invalid category id')];

export const listCategoriesValidator = [
  query('type').optional().isIn(['product']).withMessage('Invalid category type'),
  query('activeOnly').optional().isBoolean().withMessage('activeOnly must be a boolean'),
];

export const createCategoryValidator = [
  body('name').trim().isLength({ min: 2, max: 60 }).withMessage('Name must be 2-60 characters'),
  body('description').optional().trim().isLength({ max: 300 }),
  body('type').optional().isIn(['product']).withMessage('Invalid category type'),
  body('isActive').optional().isBoolean(),
  body('sortOrder').optional().isInt({ min: 0 }),
];

export const updateCategoryValidator = [
  ...categoryIdValidator,
  body('name').optional().trim().isLength({ min: 2, max: 60 }),
  body('description').optional().trim().isLength({ max: 300 }),
  body('isActive').optional().isBoolean(),
  body('sortOrder').optional().isInt({ min: 0 }),
];

export default { categoryIdValidator, listCategoriesValidator, createCategoryValidator, updateCategoryValidator };
