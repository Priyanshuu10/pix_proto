import Coupon from './Coupon.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'name:asc': 'name',
  'name:desc': '-name',
  'value:asc': 'value',
  'value:desc': '-value',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, status }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { code: { $regex: search, $options: 'i' } },
      { name: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  return query;
}

export const couponRepository = {
  list({ search, status, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, status });
    const skip = (page - 1) * limit;

    return Promise.all([
      Coupon.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      Coupon.countDocuments(query),
    ]);
  },

  findById(id) {
    return Coupon.findOne({ _id: id, isDeleted: false }).exec();
  },

  findByCode(code) {
    return Coupon.findOne({ code: code.toUpperCase(), isDeleted: false }).exec();
  },

  countAll() {
    return Coupon.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return Coupon.countDocuments({ status, isDeleted: false });
  },

  create(data) {
    return Coupon.create(data);
  },

  updateById(id, update) {
    return Coupon.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  softDeleteById(id) {
    return Coupon.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },
};

export default couponRepository;
