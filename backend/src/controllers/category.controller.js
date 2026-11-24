import categoryService from '../services/category.service.js';
import sendSuccess from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const listCategories = asyncHandler(async (req, res) => {
  const { type, activeOnly } = req.query;
  const categories = await categoryService.list({
    type: type || 'product',
    activeOnly: activeOnly === 'true',
  });
  sendSuccess(res, { data: categories });
});

export const getCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.getById(req.params.id);
  sendSuccess(res, { data: category });
});

export const createCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: category });
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.update(req.params.id, req.body);
  sendSuccess(res, { data: category });
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.remove(req.params.id);
  sendSuccess(res, { data: { deleted: true } });
});

export default { listCategories, getCategory, createCategory, updateCategory, deleteCategory };
