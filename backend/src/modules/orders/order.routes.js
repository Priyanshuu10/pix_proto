import { Router } from 'express';
import * as orderController from './order.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import {
  listOrdersValidator,
  changeStatusValidator,
  bulkStatusValidator,
  cancelOrderValidator,
  refundOrderValidator,
  trackingValidator,
  sendTrackingValidator,
  addNoteValidator,
  orderIdValidator,
} from './order.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.ORDERS_READ), listOrdersValidator, validate, orderController.listOrders);
router.get('/stats', authorize(PERMISSIONS.ORDERS_READ), orderController.getOrderStats);
router.get('/:orderId', authorize(PERMISSIONS.ORDERS_READ), orderIdValidator, validate, orderController.getOrder);
router.patch('/:orderId/status', authorize(PERMISSIONS.ORDERS_WRITE), changeStatusValidator, validate, orderController.changeOrderStatus);
router.post('/bulk/status', authorize(PERMISSIONS.ORDERS_WRITE), bulkStatusValidator, validate, orderController.bulkStatus);
router.post('/:orderId/cancel', authorize(PERMISSIONS.ORDERS_WRITE), cancelOrderValidator, validate, orderController.cancelOrder);
router.post('/:orderId/refund', authorize(PERMISSIONS.ORDERS_WRITE), refundOrderValidator, validate, orderController.refundOrder);
router.put('/:orderId/tracking', authorize(PERMISSIONS.ORDERS_WRITE), trackingValidator, validate, orderController.saveTracking);
router.post('/:orderId/send-tracking', authorize(PERMISSIONS.ORDERS_WRITE), sendTrackingValidator, validate, orderController.sendTracking);
router.post('/:orderId/notes', authorize(PERMISSIONS.ORDERS_WRITE), addNoteValidator, validate, orderController.addNote);
router.get('/:orderId/invoice', authorize(PERMISSIONS.ORDERS_READ), orderIdValidator, validate, orderController.getInvoice);
router.get('/export', authorize(PERMISSIONS.ORDERS_READ), orderController.exportOrders);

export default router;
