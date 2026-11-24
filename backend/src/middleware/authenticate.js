import { verifyAccessToken } from '../utils/jwt.js';
import adminRepository from '../repositories/admin.repository.js';
import sessionRepository from '../repositories/session.repository.js';
import ApiError from '../utils/ApiError.js';
import { ERROR_CODES } from '../constants/errorCodes.js';
import asyncHandler from '../utils/asyncHandler.js';

function extractBearerToken(req) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return null;
  return token;
}

/**
 * Verifies the access token AND re-checks the admin + session on every
 * request. This costs two lightweight indexed lookups per request, but
 * means deactivating an admin or revoking a single session takes effect
 * immediately instead of waiting up to the access token's 15-minute
 * lifetime — an intentional security-over-micro-performance tradeoff
 * for an admin panel.
 */
const authenticate = asyncHandler(async (req, res, next) => {
  const token = extractBearerToken(req);
  if (!token) {
    throw ApiError.unauthorized('Authentication token required', ERROR_CODES.UNAUTHORIZED);
  }

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw ApiError.unauthorized('Access token has expired', ERROR_CODES.TOKEN_EXPIRED);
    }
    throw ApiError.unauthorized('Invalid access token', ERROR_CODES.TOKEN_INVALID);
  }

  const [admin, session] = await Promise.all([
    adminRepository.findById(payload.sub),
    sessionRepository.findById(payload.sid),
  ]);

  if (!admin || !admin.isActive) {
    throw ApiError.unauthorized('Account is no longer active', ERROR_CODES.UNAUTHORIZED);
  }
  if (!session || !session.isActive() || String(session.admin) !== String(admin._id)) {
    throw ApiError.unauthorized('Session is no longer valid', ERROR_CODES.TOKEN_INVALID);
  }

  req.admin = admin;
  req.session = session;
  next();
});

export default authenticate;
