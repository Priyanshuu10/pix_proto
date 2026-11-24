import { Router } from 'express';
import * as couponController from './coupon.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import {
  listCouponsValidator,
  createCouponValidator,
  updateCouponValidator,
  changeStatusValidator,
  validateCouponValidator,
  couponIdValidator,
} from './coupon.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.COUPONS_READ), listCouponsValidator, validate, couponController.listCoupons);
router.get('/stats', authorize(PERMISSIONS.COUPONS_READ), couponController.getCouponStats);
router.get('/:couponId', authorize(PERMISSIONS.COUPONS_READ), couponIdValidator, validate, couponController.getCoupon);
router.post('/', authorize(PERMISSIONS.COUPONS_WRITE), createCouponValidator, validate, couponController.createCoupon);
router.put('/:couponId', authorize(PERMISSIONS.COUPONS_WRITE), updateCouponValidator, validate, couponController.updateCoupon);
router.patch('/:couponId/status', authorize(PERMISSIONS.COUPONS_WRITE), changeStatusValidator, validate, couponController.changeCouponStatus);
router.delete('/:couponId', authorize(PERMISSIONS.COUPONS_WRITE), couponIdValidator, validate, couponController.deleteCoupon);
router.post('/validate', authorize(PERMISSIONS.COUPONS_READ), validateCouponValidator, validate, couponController.validateCoupon);

export default router;
