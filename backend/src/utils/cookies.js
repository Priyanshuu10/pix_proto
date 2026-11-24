import env from '../config/env.js';

const REFRESH_COOKIE_PATH = '/api/v1/auth';

export function refreshTokenMaxAgeMs() {
  const match = /^(\d+)([smhd])$/.exec(env.jwt.refreshExpiresIn);
  if (!match) return 7 * 24 * 60 * 60 * 1000; // default 7d
  const value = Number(match[1]);
  const unitMs = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };
  return value * unitMs[match[2]];
}

export function setRefreshCookie(res, token) {
  res.cookie(env.cookie.refreshTokenName, token, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? 'strict' : 'lax',
    path: REFRESH_COOKIE_PATH,
    maxAge: refreshTokenMaxAgeMs(),
    signed: true,
  });
}

export function clearRefreshCookie(res) {
  res.clearCookie(env.cookie.refreshTokenName, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? 'strict' : 'lax',
    path: REFRESH_COOKIE_PATH,
    signed: true,
  });
}

export default { setRefreshCookie, clearRefreshCookie, refreshTokenMaxAgeMs };
