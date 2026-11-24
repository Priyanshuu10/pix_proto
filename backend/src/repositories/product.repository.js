import Product from '../models/Product.js';

const SORT_MAP = {
  'createdAt:desc': '-createdAt',
  'createdAt:asc': 'createdAt',
  'price:asc': 'pricing.discountedPrice',
  'price:desc': '-pricing.discountedPrice',
  'name:asc': 'name',
  'name:desc': '-name',
  'stock:asc': 'inventory.stock',
  'stock:desc': '-inventory.stock',
};

export const productRepository = {
  resolveSort(sort) {
    return SORT_MAP[sort] || '-createdAt';
  },

  list({ filter = {}, search, sort = 'createdAt:desc', page = 1, limit = 20 } = {}) {
    const query = { isDeleted: false, ...filter };
    if (search) {
      query.$text = { $search: search };
    }
    const skip = (page - 1) * limit;
    return Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort(productRepository.resolveSort(sort))
        .skip(skip)
        .limit(limit)
        .exec(),
      Product.countDocuments(query),
    ]);
  },

  findById(id, { includeDeleted = false } = {}) {
    const query = { _id: id };
    if (!includeDeleted) query.isDeleted = false;
    return Product.findOne(query).populate('category', 'name slug').exec();
  },

  findBySku(sku, excludeId = null) {
    const query = { 'inventory.sku': sku.toUpperCase() };
    if (excludeId) query._id = { $ne: excludeId };
    return Product.findOne(query).exec();
  },

  findBySlug(slug, excludeId = null) {
    const query = { 'seo.slug': slug };
    if (excludeId) query._id = { $ne: excludeId };
    return Product.findOne(query).exec();
  },

  countByCategory(categoryId) {
    return Product.countDocuments({ category: categoryId, isDeleted: false });
  },

  create(data) {
    return Product.create(data);
  },

  updateById(id, update) {
    return Product.findByIdAndUpdate(id, update, { new: true, runValidators: true })
      .populate('category', 'name slug')
      .exec();
  },

  softDeleteById(id) {
    return Product.findByIdAndUpdate(
      id,
      { isDeleted: true, deletedAt: new Date() },
      { new: true }
    ).exec();
  },

  bulkSetStatus(ids, status) {
    return Product.updateMany({ _id: { $in: ids }, isDeleted: false }, { status }).exec();
  },

  bulkSoftDelete(ids) {
    return Product.updateMany(
      { _id: { $in: ids }, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() }
    ).exec();
  },

  countAll() {
    return Product.countDocuments({ isDeleted: false });
  },
};

export default productRepository;
