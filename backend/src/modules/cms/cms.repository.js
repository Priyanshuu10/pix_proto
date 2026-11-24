import Page from './Page.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'title:asc': 'title',
  'title:desc': '-title',
};

function resolveSort(sort) {
  return SORT_MAP[sort] || '-createdAt';
}

function buildQuery({ search, status, pageType, slug, from, to }) {
  const query = { isDeleted: false };

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) query.status = status;
  if (pageType) query.pageType = pageType;
  if (slug) query.slug = slug;

  if (from || to) {
    query.createdAt = {};
    if (from) query.createdAt.$gte = new Date(from);
    if (to) query.createdAt.$lte = new Date(to);
  }

  return query;
}

const cmsRepository = {
  list({ search, status, pageType, slug, from, to, sort = 'createdAt:desc', page = 1, limit = 20 }) {
    const query = buildQuery({ search, status, pageType, slug, from, to });
    const skip = (page - 1) * limit;

    return Promise.all([
      Page.find(query).sort(resolveSort(sort)).skip(skip).limit(limit).exec(),
      Page.countDocuments(query),
    ]);
  },

  findById(id) {
    return Page.findOne({ _id: id, isDeleted: false }).exec();
  },

  create(payload) {
    return Page.create(payload);
  },

  updateById(id, update) {
    return Page.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  removeById(id) {
    return Page.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true }).exec();
  },

  countAll() {
    return Page.countDocuments({ isDeleted: false });
  },

  countByStatus(status) {
    return Page.countDocuments({ status, isDeleted: false });
  },
};

export default cmsRepository;
