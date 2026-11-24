import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const SECRET_BYTES = 32;
const SALT_ROUNDS = 10;

/**
 * Refresh tokens are opaque (not JWTs) so they can be instantly and
 * unambiguously revoked server-side. Format: "<sessionId>.<rawSecret>".
 * Only a bcrypt hash of the secret is ever persisted, so a leaked DB
 * dump can't be used to mint valid refresh tokens.
 */
export function generateRefreshSecret() {
  return crypto.randomBytes(SECRET_BYTES).toString('hex');
}

export function hashRefreshSecret(secret) {
  return bcrypt.hash(secret, SALT_ROUNDS);
}

export function compareRefreshSecret(secret, hash) {
  return bcrypt.compare(secret, hash);
}

export function buildRefreshToken(sessionId, secret) {
  return `${sessionId}.${secret}`;
}

export function parseRefreshToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [sessionId, secret] = token.split('.');
  if (!sessionId || !secret) return null;
  return { sessionId, secret };
}

export default {
  generateRefreshSecret,
  hashRefreshSecret,
  compareRefreshSecret,
  buildRefreshToken,
  parseRefreshToken,
};
