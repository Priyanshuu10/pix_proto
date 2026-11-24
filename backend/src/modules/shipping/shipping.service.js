import shippingRepository from './shipping.repository.js';
import ApiError from '../../utils/ApiError.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

async function getById(id) {
  const method = await shippingRepository.findById(id);
  if (!method) throw ApiError.notFound('Shipping method not found');
  return method;
}

async function list({ search, status, type, carrier, from, to, sort, page, limit }) {
  const [methods, total] = await shippingRepository.list({
    search,
    status,
    type,
    carrier,
    from,
    to,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    methods,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function getStats() {
  const [total, active, disabled, draft] = await Promise.all([
    shippingRepository.countAll(),
    shippingRepository.countByStatus('active'),
    shippingRepository.countByStatus('disabled'),
    shippingRepository.countByStatus('draft'),
  ]);

  return { total, active, disabled, draft };
}

async function create(payload) {
  return shippingRepository.create(payload);
}

async function update(id, payload) {
  await getById(id);
  return shippingRepository.updateById(id, payload);
}

async function changeStatus(id, status) {
  const method = await getById(id);
  return shippingRepository.updateById(id, { status, isActive: status === 'active' });
}

async function remove(id) {
  await getById(id);
  return shippingRepository.removeById(id);
}

export default {
  getById,
  list,
  getStats,
  create,
  update,
  changeStatus,
  remove,
};
