import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';
import roleRoutes from './role.routes.js';
import categoryRoutes from './category.routes.js';
import productRoutes from './product.routes.js';
import orderRoutes from '../modules/orders/order.routes.js';
import customerRoutes from '../modules/customers/customer.routes.js';
import paymentRoutes from '../modules/payments/payment.routes.js';
import couponRoutes from '../modules/coupons/coupon.routes.js';
import analyticsRoutes from '../modules/analytics/analytics.routes.js';
import shippingRoutes from '../modules/shipping/shipping.routes.js';
import cmsRoutes from '../modules/cms/cms.routes.js';
import settingsRoutes from '../modules/settings/settings.routes.js';
import instagramRoutes from '../modules/instagram/instagram.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/roles', roleRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/customers', customerRoutes);
router.use('/payments', paymentRoutes);
router.use('/coupons', couponRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/shipping', shippingRoutes);
router.use('/cms', cmsRoutes);
router.use('/settings', settingsRoutes);
router.use('/instagram', instagramRoutes);

export default router;
