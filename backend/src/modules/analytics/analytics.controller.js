import analyticsService from './analytics.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';

export const getSummary = asyncHandler(async (req, res) => {
  const summary = await analyticsService.getSummary(req.query);
  sendSuccess(res, { data: summary });
});

export const getPerformance = asyncHandler(async (req, res) => {
  const performance = await analyticsService.getPerformance(req.query);
  sendSuccess(res, { data: performance });
});

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await analyticsService.getCategories(req.query);
  sendSuccess(res, { data: categories });
});

export const getTopProducts = asyncHandler(async (req, res) => {
  const products = await analyticsService.getTopProducts(req.query);
  sendSuccess(res, { data: products });
});

export const getCustomerRetention = asyncHandler(async (req, res) => {
  const retention = await analyticsService.getCustomerRetention(req.query);
  sendSuccess(res, { data: retention });
});

export const getGeography = asyncHandler(async (req, res) => {
  const geography = await analyticsService.getGeography(req.query);
  sendSuccess(res, { data: geography });
});

export const getHourlyOrders = asyncHandler(async (req, res) => {
  const hourly = await analyticsService.getHourlyOrders(req.query);
  sendSuccess(res, { data: hourly });
});

export const getOrderStatus = asyncHandler(async (req, res) => {
  const status = await analyticsService.getOrderStatus(req.query);
  sendSuccess(res, { data: status });
});

export const getPaymentsAnalytics = asyncHandler(async (req, res) => {
  const payments = await analyticsService.getPaymentsAnalytics(req.query);
  sendSuccess(res, { data: payments });
});

export const createCustomReport = asyncHandler(async (req, res) => {
  const report = await analyticsService.createCustomReport(req.body);
  sendSuccess(res, { data: report });
});

export const exportReport = asyncHandler(async (req, res) => {
  const exportResult = await analyticsService.exportReport(req.params.reportId, req.query);
  sendSuccess(res, { data: exportResult });
});

export default {
  getSummary,
  getPerformance,
  getCategories,
  getTopProducts,
  getCustomerRetention,
  getGeography,
  getHourlyOrders,
  getOrderStatus,
  getPaymentsAnalytics,
  createCustomReport,
  exportReport,
};
