import Admin from '../models/Admin.js';

export const adminRepository = {
  findByEmail(email, { withPassword = false } = {}) {
    const query = Admin.findOne({ email: email.toLowerCase() }).populate('role');
    if (withPassword) query.select('+passwordHash');
    return query.exec();
  },

  findById(id, { withPassword = false } = {}) {
    const query = Admin.findById(id).populate('role');
    if (withPassword) query.select('+passwordHash');
    return query.exec();
  },

  create(data) {
    return Admin.create(data);
  },

  updateById(id, update) {
    return Admin.findByIdAndUpdate(id, update, { new: true, runValidators: true }).populate('role');
  },

  countAll() {
    return Admin.countDocuments();
  },

  list({ filter = {}, page = 1, limit = 20, sort = '-createdAt' } = {}) {
    const skip = (page - 1) * limit;
    return Promise.all([
      Admin.find(filter).populate('role').sort(sort).skip(skip).limit(limit).exec(),
      Admin.countDocuments(filter),
    ]);
  },
};

export default adminRepository;
