import shippingService from './shipping.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listShippingMethods = asyncHandler(async (req, res) => {
  const { methods, meta } = await shippingService.list(req.query);
  sendSuccess(res, { data: methods, meta });
});

export const getShippingStats = asyncHandler(async (req, res) => {
  const stats = await shippingService.getStats();
  sendSuccess(res, { data: stats });
});

export const getShippingMethod = asyncHandler(async (req, res) => {
  const method = await shippingService.getById(req.params.shippingId);
  sendSuccess(res, { data: method });
});

export const createShippingMethod = asyncHandler(async (req, res) => {
  const method = await shippingService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: method });
});

export const updateShippingMethod = asyncHandler(async (req, res) => {
  const method = await shippingService.update(req.params.shippingId, req.body);
  sendSuccess(res, { data: method });
});

export const changeShippingStatus = asyncHandler(async (req, res) => {
  const method = await shippingService.changeStatus(req.params.shippingId, req.body.status);
  sendSuccess(res, { data: method });
});

export const deleteShippingMethod = asyncHandler(async (req, res) => {
  await shippingService.remove(req.params.shippingId);
  sendSuccess(res, { data: { deleted: true } });
});

export default {
  listShippingMethods,
  getShippingStats,
  getShippingMethod,
  createShippingMethod,
  updateShippingMethod,
  changeShippingStatus,
  deleteShippingMethod,
};
