import Session from '../models/Session.js';

export const sessionRepository = {
  create(data) {
    return Session.create(data);
  },

  findById(id, { withHash = false } = {}) {
    const query = Session.findById(id);
    if (withHash) query.select('+refreshTokenHash');
    return query.exec();
  },

  findActiveByAdmin(adminId) {
    return Session.find({ admin: adminId, revokedAt: null, expiresAt: { $gt: new Date() } })
      .sort('-lastUsedAt')
      .exec();
  },

  updateById(id, update) {
    return Session.findByIdAndUpdate(id, update, { new: true }).exec();
  },

  revokeById(id, reason = null) {
    return Session.findByIdAndUpdate(id, { revokedAt: new Date(), revokedReason: reason }, { new: true }).exec();
  },

  revokeAllForAdmin(adminId, { exceptId = null } = {}) {
    const filter = { admin: adminId, revokedAt: null };
    if (exceptId) filter._id = { $ne: exceptId };
    return Session.updateMany(filter, { revokedAt: new Date(), revokedReason: 'bulk_revoke' });
  },
};

export default sessionRepository;
