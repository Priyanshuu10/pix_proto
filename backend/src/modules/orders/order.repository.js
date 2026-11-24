import Order from './Order.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'total:asc': 'total',
  'total:desc': '-total',
  'status:asc': 'status',
  'status:desc': '-status',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, status, paymentMethod, paymentStatus, from, to }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { orderNumber: { $regex: search, $options: 'i' } },
      { customerName: { $regex: search, $options: 'i' } },
      { customerEmail: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  if (paymentMethod) query.paymentMethod = paymentMethod;
  if (paymentStatus) query.paymentStatus = paymentStatus;

  if (from || to) {
    query.createdAt = {};
    if (from) query.createdAt.$gte = new Date(from);
    if (to) query.createdAt.$lte = new Date(to);
  }

  return query;
}

export const orderRepository = {
  list({ search, status, paymentMethod, paymentStatus, from, to, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, status, paymentMethod, paymentStatus, from, to });
    const skip = (page - 1) * limit;

    return Promise.all([
      Order.find(query)
        .sort(resolveSort(sort))
        .skip(skip)
        .limit(limit)
        .exec(),
      Order.countDocuments(query),
    ]);
  },

  findById(id) {
    return Order.findOne({ _id: id, isDeleted: false }).exec();
  },

  create(data) {
    return Order.create(data);
  },

  updateById(id, update) {
    return Order.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  bulkUpdateStatus(ids, status) {
    return Order.updateMany({ _id: { $in: ids }, isDeleted: false }, { status }).exec();
  },

  softDeleteById(id) {
    return Order.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },

  countAll() {
    return Order.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return Order.countDocuments({ status, isDeleted: false });
  },
};

export default orderRepository;
