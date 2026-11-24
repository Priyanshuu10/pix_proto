import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as authController from '../controllers/auth.controller.js';
import authenticate from '../middleware/authenticate.js';
import validate from '../middleware/validate.js';
import { loginValidator, changePasswordValidator, updateProfileValidator } from '../validators/auth.validator.js';
import env from '../config/env.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.authMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'RATE_LIMITED', message: 'Too many login attempts. Please try again later.', details: [] },
  },
});

router.post('/login', loginLimiter, loginValidator, validate, authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

router.get('/me', authenticate, authController.me);
router.patch('/me', authenticate, updateProfileValidator, validate, authController.updateMe);
router.post(
  '/change-password',
  authenticate,
  changePasswordValidator,
  validate,
  authController.changePassword
);

router.get('/sessions', authenticate, authController.listSessions);
router.delete('/sessions/others', authenticate, authController.revokeOtherSessions);
router.delete('/sessions/:id', authenticate, authController.revokeSession);

export default router;
