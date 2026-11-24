import settingsService from './settings.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listSettings = asyncHandler(async (req, res) => {
  const { settings, meta } = await settingsService.list(req.query);
  sendSuccess(res, { data: settings, meta });
});

export const getSetting = asyncHandler(async (req, res) => {
  const setting = await settingsService.getById(req.params.settingId);
  sendSuccess(res, { data: setting });
});

export const getSettingByKey = asyncHandler(async (req, res) => {
  const setting = await settingsService.getByKey(req.params.key);
  sendSuccess(res, { data: setting });
});

export const createSetting = asyncHandler(async (req, res) => {
  const setting = await settingsService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: setting });
});

export const updateSetting = asyncHandler(async (req, res) => {
  const setting = await settingsService.update(req.params.settingId, req.body);
  sendSuccess(res, { data: setting });
});

export const deleteSetting = asyncHandler(async (req, res) => {
  await settingsService.remove(req.params.settingId);
  sendSuccess(res, { data: { deleted: true } });
});

export default {
  listSettings,
  getSetting,
  getSettingByKey,
  createSetting,
  updateSetting,
  deleteSetting,
};
