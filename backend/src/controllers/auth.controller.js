import authService from '../services/auth.service.js';
import sessionRepository from '../repositories/session.repository.js';
import sendSuccess from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { setRefreshCookie, clearRefreshCookie } from '../utils/cookies.js';
import env from '../config/env.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

function requestMeta(req) {
  return { userAgent: req.headers['user-agent'] || '', ip: req.ip };
}

export const login = asyncHandler(async (req, res) => {
  const { admin, accessToken, refreshToken } = await authService.login(req.body, requestMeta(req));
  setRefreshCookie(res, refreshToken);
  sendSuccess(res, { data: { admin, accessToken } });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.signedCookies?.[env.cookie.refreshTokenName];
  const { admin, accessToken, refreshToken } = await authService.refresh(token, requestMeta(req));
  setRefreshCookie(res, refreshToken);
  sendSuccess(res, { data: { admin, accessToken } });
});

export const logout = asyncHandler(async (req, res) => {
  const token = req.signedCookies?.[env.cookie.refreshTokenName];
  await authService.logout(token);
  clearRefreshCookie(res);
  sendSuccess(res, { data: { loggedOut: true } });
});

export const me = asyncHandler(async (req, res) => {
  sendSuccess(res, { data: { admin: req.admin } });
});

export const updateMe = asyncHandler(async (req, res) => {
  const admin = await authService.updateProfile(req.admin._id, req.body);
  sendSuccess(res, { data: { admin } });
});

export const changePassword = asyncHandler(async (req, res) => {
  await authService.changePassword(req.admin._id, req.body);
  sendSuccess(res, { data: { passwordChanged: true } });
});

export const listSessions = asyncHandler(async (req, res) => {
  const sessions = await sessionRepository.findActiveByAdmin(req.admin._id);
  const data = sessions.map((s) => ({
    id: s._id,
    userAgent: s.userAgent,
    ip: s.ip,
    createdAt: s.createdAt,
    lastUsedAt: s.lastUsedAt,
    expiresAt: s.expiresAt,
    isCurrent: String(s._id) === String(req.session._id),
  }));
  sendSuccess(res, { data });
});

export const revokeSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const session = await sessionRepository.findById(id);
  if (!session || String(session.admin) !== String(req.admin._id)) {
    throw ApiError.notFound('Session not found');
  }
  await sessionRepository.revokeById(id, 'manual_revoke');
  sendSuccess(res, { statusCode: HTTP_STATUS.OK, data: { revoked: true } });
});

export const revokeOtherSessions = asyncHandler(async (req, res) => {
  await sessionRepository.revokeAllForAdmin(req.admin._id, { exceptId: req.session._id });
  sendSuccess(res, { data: { revoked: true } });
});

export default {
  login,
  refresh,
  logout,
  me,
  updateMe,
  changePassword,
  listSessions,
  revokeSession,
  revokeOtherSessions,
};
