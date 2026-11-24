import Role from '../models/Role.js';

export const roleRepository = {
  findAll() {
    return Role.find().sort('name').exec();
  },

  findById(id) {
    return Role.findById(id).exec();
  },

  findByName(name) {
    return Role.findOne({ name }).exec();
  },

  create(data) {
    return Role.create(data);
  },

  updateById(id, update) {
    return Role.findByIdAndUpdate(id, update, { new: true, runValidators: true }).exec();
  },

  deleteById(id) {
    return Role.findByIdAndDelete(id).exec();
  },

  countAll() {
    return Role.countDocuments();
  },
};

export default roleRepository;
