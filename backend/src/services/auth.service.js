import adminRepository from '../repositories/admin.repository.js';
import sessionRepository from '../repositories/session.repository.js';
import tokenService from './token.service.js';
import ApiError from '../utils/ApiError.js';
import { ERROR_CODES } from '../constants/errorCodes.js';
import Admin from '../models/Admin.js';
import logger from '../config/logger.js';

async function login({ email, password }, meta) {
  const admin = await adminRepository.findByEmail(email, { withPassword: true });

  // Same generic message whether the email doesn't exist or the password
  // is wrong, so login can't be used to enumerate valid admin emails.
  const invalidCredentials = () =>
    ApiError.unauthorized('Invalid email or password', ERROR_CODES.INVALID_CREDENTIALS);

  if (!admin) throw invalidCredentials();
  if (!admin.isActive) {
    throw ApiError.forbidden('This account has been deactivated. Contact a super admin.', ERROR_CODES.FORBIDDEN);
  }

  const passwordMatches = await admin.comparePassword(password);
  if (!passwordMatches) {
    logger.warn(`Failed login attempt for ${email}`);
    throw invalidCredentials();
  }

  const { accessToken, refreshToken } = await tokenService.createSession(admin._id, meta);

  admin.lastLoginAt = new Date();
  await admin.save({ validateBeforeSave: false });

  logger.info(`Admin ${admin._id} (${admin.email}) logged in`);

  return { admin, accessToken, refreshToken };
}

async function refresh(refreshToken, meta) {
  if (!refreshToken) {
    throw ApiError.unauthorized('No refresh token provided', ERROR_CODES.TOKEN_INVALID);
  }
  const { accessToken, refreshToken: newRefreshToken, session } = await tokenService.rotateSession(
    refreshToken,
    meta
  );
  const admin = await adminRepository.findById(session.admin);
  if (!admin || !admin.isActive) {
    await sessionRepository.revokeById(session._id, 'admin_inactive');
    throw ApiError.unauthorized('Account is no longer active', ERROR_CODES.UNAUTHORIZED);
  }
  return { accessToken, refreshToken: newRefreshToken, admin };
}

async function logout(refreshToken) {
  if (refreshToken) {
    await tokenService.revokeSessionFromToken(refreshToken);
  }
}

async function changePassword(adminId, { currentPassword, newPassword }) {
  const admin = await adminRepository.findById(adminId, { withPassword: true });
  if (!admin) throw ApiError.notFound('Admin not found');

  const matches = await admin.comparePassword(currentPassword);
  if (!matches) {
    throw ApiError.badRequest('Current password is incorrect', [
      { field: 'currentPassword', message: 'Current password is incorrect' },
    ]);
  }

  admin.passwordHash = await Admin.hashPassword(newPassword);
  admin.passwordChangedAt = new Date();
  await admin.save();

  // Changing password invalidates every other active session so a
  // stolen refresh token becomes useless immediately.
  await sessionRepository.revokeAllForAdmin(adminId);

  logger.info(`Admin ${adminId} changed their password; all sessions revoked`);
}

async function updateProfile(adminId, updates) {
  const allowed = {};
  if (updates.name !== undefined) allowed.name = updates.name;
  const admin = await adminRepository.updateById(adminId, allowed);
  if (!admin) throw ApiError.notFound('Admin not found');
  return admin;
}

export default {
  login,
  refresh,
  logout,
  changePassword,
  updateProfile,
};
