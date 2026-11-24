import productService from '../services/product.service.js';
import sendSuccess from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const listProducts = asyncHandler(async (req, res) => {
  const { search, categoryId, status, stockState, sort, page, limit } = req.query;
  const { products, meta } = await productService.list({
    search,
    categoryId,
    status,
    stockState,
    sort,
    page,
    limit,
  });
  sendSuccess(res, { data: products, meta });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getById(req.params.productId);
  sendSuccess(res, { data: product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.update(req.params.productId, req.body);
  sendSuccess(res, { data: product });
});

export const changeProductStatus = asyncHandler(async (req, res) => {
  const product = await productService.changeStatus(req.params.productId, req.body.status);
  sendSuccess(res, { data: product });
});

export const updateProductInventory = asyncHandler(async (req, res) => {
  const product = await productService.updateInventory(req.params.productId, req.body);
  sendSuccess(res, { data: product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await productService.remove(req.params.productId);
  sendSuccess(res, { data: { deleted: true } });
});

export const bulkProductAction = asyncHandler(async (req, res) => {
  const result = await productService.bulkAction(req.body);
  sendSuccess(res, { data: result });
});

export const uploadProductImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    throw ApiError.badRequest('At least one image file is required (field name: "images")');
  }
  const product = await productService.addImages(req.params.productId, req.files);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: product });
});

export const deleteProductImage = asyncHandler(async (req, res) => {
  const product = await productService.removeImage(req.params.productId, req.params.imageId);
  sendSuccess(res, { data: product });
});

export const reorderProductImages = asyncHandler(async (req, res) => {
  const product = await productService.reorderImages(req.params.productId, req.body.imageIds);
  sendSuccess(res, { data: product });
});

export default {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  changeProductStatus,
  updateProductInventory,
  deleteProduct,
  bulkProductAction,
  uploadProductImages,
  deleteProductImage,
  reorderProductImages,
};
