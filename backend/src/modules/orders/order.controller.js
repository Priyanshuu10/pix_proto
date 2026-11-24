import orderService from './order.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listOrders = asyncHandler(async (req, res) => {
  const { search, status, paymentMethod, paymentStatus, from, to, sort, page, limit } = req.query;
  const { orders, meta } = await orderService.list({
    search,
    status,
    paymentMethod,
    paymentStatus,
    from,
    to,
    sort,
    page,
    limit,
  });
  sendSuccess(res, { data: orders, meta });
});

export const getOrderStats = asyncHandler(async (req, res) => {
  const stats = await orderService.getStats();
  sendSuccess(res, { data: stats });
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await orderService.getById(req.params.orderId);
  sendSuccess(res, { data: order });
});

export const changeOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.changeStatus(req.params.orderId, req.body.status, req.body.note);
  sendSuccess(res, { data: order });
});

export const bulkStatus = asyncHandler(async (req, res) => {
  const result = await orderService.bulkStatus(req.body.ids, req.body.status);
  sendSuccess(res, { data: result });
});

export const cancelOrder = asyncHandler(async (req, res) => {
  const order = await orderService.cancelOrder(req.params.orderId, req.body);
  sendSuccess(res, { data: order });
});

export const refundOrder = asyncHandler(async (req, res) => {
  const order = await orderService.refundOrder(req.params.orderId, req.body);
  sendSuccess(res, { data: order });
});

export const saveTracking = asyncHandler(async (req, res) => {
  const order = await orderService.saveTracking(req.params.orderId, req.body);
  sendSuccess(res, { data: order });
});

export const sendTracking = asyncHandler(async (req, res) => {
  const result = await orderService.sendTracking(req.params.orderId, req.body);
  sendSuccess(res, { data: result });
});

export const addNote = asyncHandler(async (req, res) => {
  const order = await orderService.addNote(req.params.orderId, req.body.text);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: order });
});

export const getInvoice = asyncHandler(async (req, res) => {
  const invoice = await orderService.getInvoice(req.params.orderId);
  sendSuccess(res, { data: invoice });
});

export const exportOrders = asyncHandler(async (req, res) => {
  const exportResult = await orderService.exportOrders();
  sendSuccess(res, { data: exportResult });
});

export default {
  listOrders,
  getOrderStats,
  getOrder,
  changeOrderStatus,
  bulkStatus,
  cancelOrder,
  refundOrder,
  saveTracking,
  sendTracking,
  addNote,
  getInvoice,
  exportOrders,
};
