import { Router } from 'express';
import mongoose from 'mongoose';
import sendSuccess from '../utils/ApiResponse.js';

const router = Router();

const MONGO_STATES = ['disconnected', 'connected', 'connecting', 'disconnecting'];

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy
 */
router.get('/', (req, res) => {
  sendSuccess(res, {
    data: {
      status: 'ok',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      database: MONGO_STATES[mongoose.connection.readyState] || 'unknown',
      environment: process.env.NODE_ENV || 'development',
    },
  });
});

export default router;
