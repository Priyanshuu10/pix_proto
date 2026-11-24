import { Router } from 'express';
import * as analyticsController from './analytics.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { analyticsQueryValidator, customReportValidator, reportIdValidator } from './analytics.validator.js';

const router = Router();

router.use(authenticate);

router.get('/summary', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getSummary);
router.get('/performance', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getPerformance);
router.get('/categories', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getCategories);
router.get('/products/top-selling', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getTopProducts);
router.get('/customers/retention', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getCustomerRetention);
router.get('/geography/cities', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getGeography);
router.get('/orders/hourly', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getHourlyOrders);
router.get('/orders/status', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getOrderStatus);
router.get('/payments', authorize(PERMISSIONS.ANALYTICS_READ), analyticsQueryValidator, validate, analyticsController.getPaymentsAnalytics);
router.post('/reports/custom', authorize(PERMISSIONS.ANALYTICS_READ), customReportValidator, validate, analyticsController.createCustomReport);
router.get('/reports/:reportId/export', authorize(PERMISSIONS.ANALYTICS_READ), reportIdValidator, validate, analyticsController.exportReport);

export default router;
