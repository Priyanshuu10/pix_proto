import sessionRepository from '../repositories/session.repository.js';
import {
  generateRefreshSecret,
  hashRefreshSecret,
  compareRefreshSecret,
  buildRefreshToken,
  parseRefreshToken,
} from '../utils/refreshToken.js';
import { signAccessToken } from '../utils/jwt.js';
import { refreshTokenMaxAgeMs } from '../utils/cookies.js';
import ApiError from '../utils/ApiError.js';
import { ERROR_CODES } from '../constants/errorCodes.js';
import logger from '../config/logger.js';

/**
 * Creates a new session for an admin and returns both a signed access
 * token and the opaque refresh token to be set as a cookie.
 */
async function createSession(adminId, { userAgent = '', ip = '' } = {}) {
  const secret = generateRefreshSecret();
  const refreshTokenHash = await hashRefreshSecret(secret);
  const expiresAt = new Date(Date.now() + refreshTokenMaxAgeMs());

  const session = await sessionRepository.create({
    admin: adminId,
    refreshTokenHash,
    userAgent,
    ip,
    expiresAt,
  });

  const accessToken = signAccessToken({ adminId, sessionId: session._id });
  const refreshToken = buildRefreshToken(session._id, secret);

  return { accessToken, refreshToken, session };
}

/**
 * Validates and rotates a refresh token. Rotation means: the presented
 * secret is checked against the stored hash, then immediately replaced
 * with a brand new secret — so the same refresh token can never be
 * used twice. If a token is presented whose session is already revoked,
 * that's a strong signal of token theft/replay, so nothing is trusted
 * from that session again.
 */
async function rotateSession(refreshToken, { userAgent = '', ip = '' } = {}) {
  const parsed = parseRefreshToken(refreshToken);
  if (!parsed) {
    throw ApiError.unauthorized('Invalid refresh token', ERROR_CODES.TOKEN_INVALID);
  }

  const session = await sessionRepository.findById(parsed.sessionId, { withHash: true });
  if (!session) {
    throw ApiError.unauthorized('Session not found', ERROR_CODES.TOKEN_INVALID);
  }

  if (session.revokedAt) {
    logger.warn(`Refresh token reuse detected for already-revoked session ${session._id}`);
    throw ApiError.unauthorized('Session has been revoked. Please log in again.', ERROR_CODES.TOKEN_INVALID);
  }

  if (session.expiresAt <= new Date()) {
    throw ApiError.unauthorized('Session has expired. Please log in again.', ERROR_CODES.TOKEN_EXPIRED);
  }

  const matches = await compareRefreshSecret(parsed.secret, session.refreshTokenHash);
  if (!matches) {
    // Secret doesn't match a non-revoked session for this id — treat as
    // theft: revoke immediately so the legitimate holder is forced to
    // re-authenticate rather than silently trusting a bad token.
    await sessionRepository.revokeById(session._id, 'refresh_token_mismatch');
    logger.warn(`Refresh token mismatch for session ${session._id}; session revoked as a precaution`);
    throw ApiError.unauthorized('Invalid refresh token', ERROR_CODES.TOKEN_INVALID);
  }

  const newSecret = generateRefreshSecret();
  const newHash = await hashRefreshSecret(newSecret);
  const newExpiresAt = new Date(Date.now() + refreshTokenMaxAgeMs());

  await sessionRepository.updateById(session._id, {
    refreshTokenHash: newHash,
    expiresAt: newExpiresAt,
    lastUsedAt: new Date(),
    userAgent: userAgent || session.userAgent,
    ip: ip || session.ip,
  });

  const accessToken = signAccessToken({ adminId: session.admin, sessionId: session._id });
  const newRefreshToken = buildRefreshToken(session._id, newSecret);

  return { accessToken, refreshToken: newRefreshToken, session };
}

async function revokeSessionFromToken(refreshToken) {
  const parsed = parseRefreshToken(refreshToken);
  if (!parsed) return;
  await sessionRepository.revokeById(parsed.sessionId, 'logout');
}

export default {
  createSession,
  rotateSession,
  revokeSessionFromToken,
};
