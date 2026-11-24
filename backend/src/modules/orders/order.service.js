import orderRepository from './order.repository.js';
import ApiError from '../../utils/ApiError.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

async function getById(id) {
  const order = await orderRepository.findById(id);
  if (!order) throw ApiError.notFound('Order not found');
  return order;
}

async function list({ search, status, paymentMethod, paymentStatus, from, to, sort, page, limit }) {
  const [orders, total] = await orderRepository.list({
    search,
    status,
    paymentMethod,
    paymentStatus,
    from,
    to,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    orders,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function getStats() {
  const [total, pending, shipped, delivered, cancelled] = await Promise.all([
    orderRepository.countAll(),
    orderRepository.countByStatus('pending'),
    orderRepository.countByStatus('shipped'),
    orderRepository.countByStatus('delivered'),
    orderRepository.countByStatus('cancelled'),
  ]);

  return { total, pending, shipped, delivered, cancelled };
}

async function changeStatus(id, status, note) {
  const order = await getById(id);
  const update = { status };
  if (note) update.notes = [...(order.notes || []), note];
  return orderRepository.updateById(id, update);
}

async function bulkStatus(ids, status) {
  if (!ids || !ids.length) {
    throw ApiError.badRequest('ids must be a non-empty array');
  }
  const result = await orderRepository.bulkUpdateStatus(ids, status);
  return { matched: result.matchedCount, modified: result.modifiedCount };
}

async function cancelOrder(id, { reason, restock = true }) {
  const order = await getById(id);
  const update = {
    status: 'cancelled',
    paymentStatus: order.paymentStatus === 'paid' ? 'refunded' : order.paymentStatus,
  };
  if (reason) update.notes = [...(order.notes || []), reason];
  if (restock) update.restocked = true;
  return orderRepository.updateById(id, update);
}

async function refundOrder(id, { amount, reason }) {
  const order = await getById(id);
  const update = {
    paymentStatus: amount >= order.total ? 'refunded' : 'partial_refund',
  };
  if (reason) update.notes = [...(order.notes || []), reason];
  return orderRepository.updateById(id, update);
}

async function saveTracking(id, payload) {
  const order = await getById(id);
  return orderRepository.updateById(id, {
    tracking: {
      partnerId: payload.partnerId || order.tracking?.partnerId || '',
      trackingId: payload.trackingId || order.tracking?.trackingId || '',
    },
  });
}

async function sendTracking(id, { channels }) {
  await getById(id);
  return { sent: true, channels };
}

async function addNote(id, text) {
  const order = await getById(id);
  const notes = [...(order.notes || []), text];
  return orderRepository.updateById(id, { notes });
}

async function getInvoice(id) {
  const order = await getById(id);
  return {
    orderId: order._id,
    invoiceNumber: `INV-${order.orderNumber}`,
    status: 'generated',
    total: order.total,
  };
}

async function exportOrders() {
  return { exported: true, format: 'csv' };
}

export default {
  list,
  getById,
  getStats,
  changeStatus,
  bulkStatus,
  cancelOrder,
  refundOrder,
  saveTracking,
  sendTracking,
  addNote,
  getInvoice,
  exportOrders,
};
