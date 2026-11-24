import { Router } from 'express';
import * as settingsController from './settings.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { listSettingsValidator, createSettingValidator, updateSettingValidator, settingIdValidator } from './settings.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.SETTINGS_READ), listSettingsValidator, validate, settingsController.listSettings);
router.get('/key/:key', authorize(PERMISSIONS.SETTINGS_READ), settingsController.getSettingByKey);
router.get('/:settingId', authorize(PERMISSIONS.SETTINGS_READ), settingIdValidator, validate, settingsController.getSetting);
router.post('/', authorize(PERMISSIONS.SETTINGS_WRITE), createSettingValidator, validate, settingsController.createSetting);
router.put('/:settingId', authorize(PERMISSIONS.SETTINGS_WRITE), updateSettingValidator, validate, settingsController.updateSetting);
router.delete('/:settingId', authorize(PERMISSIONS.SETTINGS_WRITE), settingIdValidator, validate, settingsController.deleteSetting);

export default router;
