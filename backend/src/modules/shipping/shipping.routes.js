import { Router } from 'express';
import * as shippingController from './shipping.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import {
  shippingIdValidator,
  listShippingValidator,
  createShippingValidator,
  updateShippingValidator,
  changeShippingStatusValidator,
} from './shipping.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.SHIPPING_READ), listShippingValidator, validate, shippingController.listShippingMethods);
router.get('/stats', authorize(PERMISSIONS.SHIPPING_READ), shippingController.getShippingStats);
router.get('/:shippingId', authorize(PERMISSIONS.SHIPPING_READ), shippingIdValidator, validate, shippingController.getShippingMethod);
router.post('/', authorize(PERMISSIONS.SHIPPING_WRITE), createShippingValidator, validate, shippingController.createShippingMethod);
router.put('/:shippingId', authorize(PERMISSIONS.SHIPPING_WRITE), updateShippingValidator, validate, shippingController.updateShippingMethod);
router.patch('/:shippingId/status', authorize(PERMISSIONS.SHIPPING_WRITE), changeShippingStatusValidator, validate, shippingController.changeShippingStatus);
router.delete('/:shippingId', authorize(PERMISSIONS.SHIPPING_WRITE), shippingIdValidator, validate, shippingController.deleteShippingMethod);

export default router;
