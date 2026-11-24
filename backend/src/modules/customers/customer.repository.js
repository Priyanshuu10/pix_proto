import Customer from './Customer.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'name:asc': 'name',
  'name:desc': '-name',
  'totalSpent:asc': 'totalSpent',
  'totalSpent:desc': '-totalSpent',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, status }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  return query;
}

export const customerRepository = {
  list({ search, status, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, status });
    const skip = (page - 1) * limit;

    return Promise.all([
      Customer.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      Customer.countDocuments(query),
    ]);
  },

  findById(id) {
    return Customer.findOne({ _id: id, isDeleted: false }).exec();
  },

  countAll() {
    return Customer.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return Customer.countDocuments({ status, isDeleted: false });
  },

  updateById(id, update) {
    return Customer.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  softDeleteById(id) {
    return Customer.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },
};

export default customerRepository;
