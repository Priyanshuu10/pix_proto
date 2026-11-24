import Setting from './Setting.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'key:asc': 'key',
  'key:desc': '-key',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, group, key, from, to }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { key: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { group: { $regex: search, $options: 'i' } },
    ];
  }

  if (group) query.group = group;
  if (key) query.key = key;

  if (from || to) {
    query.createdAt = {};
    if (from) query.createdAt.$gte = new Date(from);
    if (to) query.createdAt.$lte = new Date(to);
  }

  return query;
}

const settingsRepository = {
  list({ search, group, key, from, to, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, group, key, from, to });
    const skip = (page - 1) * limit;

    return Promise.all([
      Setting.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      Setting.countDocuments(query),
    ]);
  },

  findByKey(key) {
    return Setting.findOne({ key, isDeleted: false }).exec();
  },

  findById(id) {
    return Setting.findOne({ _id: id, isDeleted: false }).exec();
  },

  create(payload) {
    return Setting.create(payload);
  },

  updateById(id, update) {
    return Setting.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  removeById(id) {
    return Setting.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },

  countAll() {
    return Setting.countDocuments({ isDeleted: false });
  },
};

export default settingsRepository;
