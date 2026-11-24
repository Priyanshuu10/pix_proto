import Category from '../models/Category.js';

export const categoryRepository = {
  findAll({ type = 'product', activeOnly = false } = {}) {
    const filter = { type };
    if (activeOnly) filter.isActive = true;
    return Category.find(filter).sort('sortOrder name').exec();
  },

  findById(id) {
    return Category.findById(id).exec();
  },

  findByName(name, type = 'product') {
    return Category.findOne({ name: new RegExp(`^${name}$`, 'i'), type }).exec();
  },

  findBySlug(slug) {
    return Category.findOne({ slug }).exec();
  },

  create(data) {
    return Category.create(data);
  },

  updateById(id, update) {
    return Category.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  deleteById(id) {
    return Category.findByIdAndDelete(id).exec();
  },

  countAll(type = 'product') {
    return Category.countDocuments({ type });
  },
};

export default categoryRepository;
