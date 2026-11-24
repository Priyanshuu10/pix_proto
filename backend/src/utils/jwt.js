import jwt from 'jsonwebtoken';
import env from '../config/env.js';

/**
 * Signs a short-lived access token. Payload is intentionally minimal
 * (admin id + session id) — the authenticate middleware loads the
 * admin + role fresh from the DB on every request so permission
 * changes and account deactivation take effect immediately, rather
 * than waiting for token expiry.
 */
export function signAccessToken({ adminId, sessionId }) {
  return jwt.sign({ sub: String(adminId), sid: String(sessionId) }, env.jwt.accessSecret, {
    expiresIn: env.jwt.accessExpiresIn,
    issuer: env.jwt.issuer,
  });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.jwt.accessSecret, { issuer: env.jwt.issuer });
}

export default { signAccessToken, verifyAccessToken };
