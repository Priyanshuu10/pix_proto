import InstagramAccount from './InstagramAccount.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'username:asc': 'username',
  'username:desc': '-username',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, status, username, from, to }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { username: { $regex: search, $options: 'i' } },
      { displayName: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  if (username) query.username = username;

  if (from || to) {
    query.createdAt = {};
    if (from) query.createdAt.$gte = new Date(from);
    if (to) query.createdAt.$lte = new Date(to);
  }

  return query;
}

const instagramRepository = {
  list({ search, status, username, from, to, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, status, username, from, to });
    const skip = (page - 1) * limit;

    return Promise.all([
      InstagramAccount.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      InstagramAccount.countDocuments(query),
    ]);
  },

  findById(id) {
    return InstagramAccount.findOne({ _id: id, isDeleted: false }).exec();
  },

  create(payload) {
    return InstagramAccount.create(payload);
  },

  updateById(id, update) {
    return InstagramAccount.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  removeById(id) {
    return InstagramAccount.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },

  countAll() {
    return InstagramAccount.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return InstagramAccount.countDocuments({ status, isDeleted: false });
  },
};

export default instagramRepository;
