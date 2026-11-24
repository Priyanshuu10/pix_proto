import couponRepository from './coupon.repository.js';
import ApiError from '../../utils/ApiError.js';

async function getById(id) {
  const coupon = await couponRepository.findById(id);
  if (!coupon) throw ApiError.notFound('Coupon not found');
  return coupon;
}

async function list({ search, status, sort, page, limit }) {
  const [coupons, total] = await couponRepository.list({ search, status, sort, page: Number(page || 1), limit: Number(limit || 20) });

  return {
    coupons,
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
    couponRepository.countAll(),
    couponRepository.countByStatus('active'),
    couponRepository.countByStatus('disabled'),
    couponRepository.countByStatus('draft'),
  ]);

  return { total, active, disabled, draft };
}

async function create(body) {
  const existing = await couponRepository.findByCode(body.code);
  if (existing) throw ApiError.conflict('Coupon code already exists');
  return couponRepository.create({
    code: body.code,
    name: body.name,
    description: body.description || '',
    type: body.type || 'percentage',
    value: body.value || 0,
    maxDiscount: body.maxDiscount || 0,
    minOrder: body.minOrder || 0,
    minItems: body.minItems || 0,
    categories: body.categories || [],
    excludeSale: body.excludeSale || false,
    firstTimeOnly: body.firstTimeOnly || false,
    totalLimit: body.totalLimit || 0,
    customerLimit: body.customerLimit || 0,
    startDate: body.startDate || null,
    endDate: body.endDate || null,
    isActive: body.isActive ?? true,
    status: body.status || (body.isActive === false ? 'disabled' : 'draft'),
    buyX: body.buyX || 0,
    getY: body.getY || 0,
  });
}

async function update(id, body) {
  const coupon = await getById(id);
  const update = {
    name: body.name || coupon.name,
    description: body.description ?? coupon.description,
    type: body.type || coupon.type,
    value: body.value ?? coupon.value,
    maxDiscount: body.maxDiscount ?? coupon.maxDiscount,
    minOrder: body.minOrder ?? coupon.minOrder,
    minItems: body.minItems ?? coupon.minItems,
    categories: body.categories ?? coupon.categories,
    excludeSale: body.excludeSale ?? coupon.excludeSale,
    firstTimeOnly: body.firstTimeOnly ?? coupon.firstTimeOnly,
    totalLimit: body.totalLimit ?? coupon.totalLimit,
    customerLimit: body.customerLimit ?? coupon.customerLimit,
    startDate: body.startDate ?? coupon.startDate,
    endDate: body.endDate ?? coupon.endDate,
    isActive: body.isActive ?? coupon.isActive,
    status: body.status || coupon.status,
    buyX: body.buyX ?? coupon.buyX,
    getY: body.getY ?? coupon.getY,
  };
  return couponRepository.updateById(id, update);
}

async function changeStatus(id, status) {
  await getById(id);
  return couponRepository.updateById(id, { status, isActive: status === 'active' });
}

async function remove(id) {
  await getById(id);
  await couponRepository.softDeleteById(id);
}

async function validateCoupon(payload) {
  const coupon = await couponRepository.findByCode(payload.code);
  if (!coupon) throw ApiError.notFound('Coupon not found');
  return { valid: true, coupon };
}

export default {
  list,
  getById,
  getStats,
  create,
  update,
  changeStatus,
  remove,
  validateCoupon,
};
