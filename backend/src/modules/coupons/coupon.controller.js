import couponService from './coupon.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listCoupons = asyncHandler(async (req, res) => {
  const { search, status, sort, page, limit } = req.query;
  const { coupons, meta } = await couponService.list({ search, status, sort, page, limit });
  sendSuccess(res, { data: coupons, meta });
});

export const getCouponStats = asyncHandler(async (req, res) => {
  const stats = await couponService.getStats();
  sendSuccess(res, { data: stats });
});

export const getCoupon = asyncHandler(async (req, res) => {
  const coupon = await couponService.getById(req.params.couponId);
  sendSuccess(res, { data: coupon });
});

export const createCoupon = asyncHandler(async (req, res) => {
  const coupon = await couponService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: coupon });
});

export const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await couponService.update(req.params.couponId, req.body);
  sendSuccess(res, { data: coupon });
});

export const changeCouponStatus = asyncHandler(async (req, res) => {
  const coupon = await couponService.changeStatus(req.params.couponId, req.body.status);
  sendSuccess(res, { data: coupon });
});

export const deleteCoupon = asyncHandler(async (req, res) => {
  await couponService.remove(req.params.couponId);
  sendSuccess(res, { data: { deleted: true } });
});

export const validateCoupon = asyncHandler(async (req, res) => {
  const result = await couponService.validateCoupon(req.body);
  sendSuccess(res, { data: result });
});

export default {
  listCoupons,
  getCouponStats,
  getCoupon,
  createCoupon,
  updateCoupon,
  changeCouponStatus,
  deleteCoupon,
  validateCoupon,
};
