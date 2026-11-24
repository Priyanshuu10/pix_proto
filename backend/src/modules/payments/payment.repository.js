import Payment from './Payment.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'amount:asc': 'amount',
  'amount:desc': '-amount',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, method, status, gateway, from, to }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { transactionId: { $regex: search, $options: 'i' } },
      { gateway: { $regex: search, $options: 'i' } },
    ];
  }

  if (method) query.method = method;
  if (status) query.status = status;
  if (gateway) query.gateway = gateway;

  if (from || to) {
    query.createdAt = {};
    if (from) query.createdAt.$gte = new Date(from);
    if (to) query.createdAt.$lte = new Date(to);
  }

  return query;
}

export const paymentRepository = {
  list({ search, method, status, gateway, from, to, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, method, status, gateway, from, to });
    const skip = (page - 1) * limit;

    return Promise.all([
      Payment.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      Payment.countDocuments(query),
    ]);
  },

  findById(id) {
    return Payment.findOne({ _id: id, isDeleted: false }).exec();
  },

  countAll() {
    return Payment.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return Payment.countDocuments({ status, isDeleted: false });
  },

  updateById(id, update) {
    return Payment.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },
};

export default paymentRepository;
