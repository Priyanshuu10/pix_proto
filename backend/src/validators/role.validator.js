import { body, param } from 'express-validator';
import { ALL_PERMISSIONS } from '../constants/permissions.js';

export const roleIdValidator = [param('id').isMongoId().withMessage('Invalid role id')];

export const createRoleValidator = [
  body('name').trim().isLength({ min: 2, max: 60 }).withMessage('Name must be 2-60 characters'),
  body('description').optional().trim().isLength({ max: 300 }),
  body('permissions').optional().isArray().withMessage('Permissions must be an array'),
  body('permissions.*')
    .optional()
    .isIn(ALL_PERMISSIONS)
    .withMessage('One or more permissions are not recognized'),
];

export const updateRoleValidator = [
  ...roleIdValidator,
  body('name').optional().trim().isLength({ min: 2, max: 60 }),
  body('description').optional().trim().isLength({ max: 300 }),
  body('permissions').optional().isArray(),
  body('permissions.*')
    .optional()
    .isIn(ALL_PERMISSIONS)
    .withMessage('One or more permissions are not recognized'),
];

export default { roleIdValidator, createRoleValidator, updateRoleValidator };
