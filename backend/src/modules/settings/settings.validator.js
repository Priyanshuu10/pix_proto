import { body, param, query } from 'express-validator';

export const settingIdValidator = [param('settingId').isMongoId().withMessage('Invalid setting id')];

export const listSettingsValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('group').optional().trim().isLength({ max: 100 }),
  query('key').optional().trim().isLength({ max: 100 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

const settingFields = () => [
  body('key').trim().isLength({ min: 2, max: 100 }).withMessage('key is required'),
  body('value').notEmpty().withMessage('value is required'),
  body('description').optional().trim().isLength({ max: 500 }),
  body('group').optional().trim().isLength({ max: 100 }),
  body('isSensitive').optional().isBoolean(),
];

export const createSettingValidator = [...settingFields()];
export const updateSettingValidator = [...settingIdValidator, ...settingFields()];

export default {
  settingIdValidator,
  listSettingsValidator,
  createSettingValidator,
  updateSettingValidator,
};
