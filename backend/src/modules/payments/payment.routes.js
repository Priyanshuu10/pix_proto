import { Router } from 'express';
import * as paymentController from './payment.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { listTransactionsValidator, refundValidator, transactionIdValidator } from './payment.validator.js';

const router = Router();

router.use(authenticate);

router.get('/summary', authorize(PERMISSIONS.PAYMENTS_READ), paymentController.getSummary);
router.get('/charts/revenue', authorize(PERMISSIONS.PAYMENTS_READ), paymentController.getRevenueChart);
router.get('/charts/methods', authorize(PERMISSIONS.PAYMENTS_READ), paymentController.getMethodChart);
router.get('/charts/volume', authorize(PERMISSIONS.PAYMENTS_READ), paymentController.getVolumeChart);
router.get('/transactions', authorize(PERMISSIONS.PAYMENTS_READ), listTransactionsValidator, validate, paymentController.listTransactions);
router.get('/transactions/:transactionId', authorize(PERMISSIONS.PAYMENTS_READ), transactionIdValidator, validate, paymentController.getTransaction);
router.post('/transactions/:transactionId/refund', authorize(PERMISSIONS.PAYMENTS_WRITE), refundValidator, validate, paymentController.refundTransaction);
router.get('/export', authorize(PERMISSIONS.PAYMENTS_READ), paymentController.exportPayments);

export default router;
