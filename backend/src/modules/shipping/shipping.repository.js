import ShippingMethod from './ShippingMethod.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'name:asc': 'name',
  'name:desc': '-name',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, status, type, carrier, from, to }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { carrier: { $regex: search, $options: 'i' } },
      { service: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  if (type) query.type = type;
  if (carrier) query.carrier = carrier;

  if (from || to) {
    query.createdAt = {};
    if (from) query.createdAt.$gte = new Date(from);
    if (to) query.createdAt.$lte = new Date(to);
  }

  return query;
}

const shippingRepository = {
  list({ search, status, type, carrier, from, to, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, status, type, carrier, from, to });
    const skip = (page - 1) * limit;

    return Promise.all([
      ShippingMethod.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      ShippingMethod.countDocuments(query),
    ]);
  },

  findById(id) {
    return ShippingMethod.findOne({ _id: id, isDeleted: false }).exec();
  },

  create(payload) {
    return ShippingMethod.create(payload);
  },

  updateById(id, update) {
    return ShippingMethod.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  removeById(id) {
    return ShippingMethod.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },

  countAll() {
    return ShippingMethod.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return ShippingMethod.countDocuments({ status, isDeleted: false });
  },
};

export default shippingRepository;
