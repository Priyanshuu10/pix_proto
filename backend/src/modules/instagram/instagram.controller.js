import instagramService from './instagram.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listInstagramAccounts = asyncHandler(async (req, res) => {
  const { accounts, meta } = await instagramService.list(req.query);
  sendSuccess(res, { data: accounts, meta });
});

export const getInstagramAccount = asyncHandler(async (req, res) => {
  const account = await instagramService.getById(req.params.accountId);
  sendSuccess(res, { data: account });
});

export const getInstagramStats = asyncHandler(async (req, res) => {
  const stats = await instagramService.getStats();
  sendSuccess(res, { data: stats });
});

export const createInstagramAccount = asyncHandler(async (req, res) => {
  const account = await instagramService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: account });
});

export const updateInstagramAccount = asyncHandler(async (req, res) => {
  const account = await instagramService.update(req.params.accountId, req.body);
  sendSuccess(res, { data: account });
});

export const disconnectInstagramAccount = asyncHandler(async (req, res) => {
  const account = await instagramService.disconnect(req.params.accountId);
  sendSuccess(res, { data: account });
});

export const deleteInstagramAccount = asyncHandler(async (req, res) => {
  await instagramService.remove(req.params.accountId);
  sendSuccess(res, { data: { deleted: true } });
});

export default {
  listInstagramAccounts,
  getInstagramAccount,
  getInstagramStats,
  createInstagramAccount,
  updateInstagramAccount,
  disconnectInstagramAccount,
  deleteInstagramAccount,
};
