import paymentService from './payment.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';

export const listTransactions = asyncHandler(async (req, res) => {
  const { search, method, status, gateway, from, to, sort, page, limit } = req.query;
  const { transactions, meta } = await paymentService.list({
    search,
    method,
    status,
    gateway,
    from,
    to,
    sort,
    page,
    limit,
  });
  sendSuccess(res, { data: transactions, meta });
});

export const getSummary = asyncHandler(async (req, res) => {
  const summary = await paymentService.getSummary();
  sendSuccess(res, { data: summary });
});

export const getRevenueChart = asyncHandler(async (req, res) => {
  const chart = await paymentService.getRevenueChart();
  sendSuccess(res, { data: chart });
});

export const getMethodChart = asyncHandler(async (req, res) => {
  const chart = await paymentService.getMethodChart();
  sendSuccess(res, { data: chart });
});

export const getVolumeChart = asyncHandler(async (req, res) => {
  const chart = await paymentService.getVolumeChart();
  sendSuccess(res, { data: chart });
});

export const getTransaction = asyncHandler(async (req, res) => {
  const transaction = await paymentService.getById(req.params.transactionId);
  sendSuccess(res, { data: transaction });
});

export const refundTransaction = asyncHandler(async (req, res) => {
  const transaction = await paymentService.refundTransaction(req.params.transactionId, req.body);
  sendSuccess(res, { data: transaction });
});

export const exportPayments = asyncHandler(async (req, res) => {
  const exportResult = await paymentService.exportPayments();
  sendSuccess(res, { data: exportResult });
});

export default {
  listTransactions,
  getSummary,
  getRevenueChart,
  getMethodChart,
  getVolumeChart,
  getTransaction,
  refundTransaction,
  exportPayments,
};
