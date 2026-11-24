import cmsService from './cms.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listPages = asyncHandler(async (req, res) => {
  const { pages, meta } = await cmsService.list(req.query);
  sendSuccess(res, { data: pages, meta });
});

export const getPage = asyncHandler(async (req, res) => {
  const page = await cmsService.getById(req.params.pageId);
  sendSuccess(res, { data: page });
});

export const getPageStats = asyncHandler(async (req, res) => {
  const stats = await cmsService.getStats();
  sendSuccess(res, { data: stats });
});

export const createPage = asyncHandler(async (req, res) => {
  const page = await cmsService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: page });
});

export const updatePage = asyncHandler(async (req, res) => {
  const page = await cmsService.update(req.params.pageId, req.body);
  sendSuccess(res, { data: page });
});

export const deletePage = asyncHandler(async (req, res) => {
  await cmsService.remove(req.params.pageId);
  sendSuccess(res, { data: { deleted: true } });
});

export default {
  listPages,
  getPage,
  getPageStats,
  createPage,
  updatePage,
  deletePage,
};
