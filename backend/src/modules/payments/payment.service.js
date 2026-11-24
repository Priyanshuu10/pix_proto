import paymentRepository from './payment.repository.js';
import ApiError from '../../utils/ApiError.js';

async function getById(id) {
  const payment = await paymentRepository.findById(id);
  if (!payment) throw ApiError.notFound('Payment transaction not found');
  return payment;
}

async function list({ search, method, status, gateway, from, to, sort, page, limit }) {
  const [transactions, total] = await paymentRepository.list({
    search,
    method,
    status,
    gateway,
    from,
    to,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    transactions,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function getSummary() {
  const [total, paid, failed, refunded, pending] = await Promise.all([
    paymentRepository.countAll(),
    paymentRepository.countByStatus('paid'),
    paymentRepository.countByStatus('failed'),
    paymentRepository.countByStatus('refunded'),
    paymentRepository.countByStatus('pending'),
  ]);

  return { total, paid, failed, refunded, pending };
}

async function refundTransaction(id, { amount, reason, internalNote }) {
  const payment = await getById(id);
  const update = {
    status: amount >= payment.amount ? 'refunded' : 'partial_refund',
    refundedAmount: amount,
    note: internalNote || reason || payment.note || '',
  };
  return paymentRepository.updateById(id, update);
}

async function getRevenueChart() {
  return { series: [] };
}

async function getMethodChart() {
  return { data: [] };
}

async function getVolumeChart() {
  return { series: [] };
}

async function exportPayments() {
  return { exported: true, format: 'csv' };
}

export default {
  list,
  getById,
  getSummary,
  refundTransaction,
  getRevenueChart,
  getMethodChart,
  getVolumeChart,
  exportPayments,
};
