import { generateRefreshSecret, hashRefreshSecret, compareRefreshSecret, buildRefreshToken, parseRefreshToken } from '../utils/refreshToken.js';
import { signAccessToken, verifyAccessToken } from '../utils/jwt.js';

describe('refresh token utilities', () => {
  it('round-trips: build -> parse -> compare against hash', async () => {
    const secret = generateRefreshSecret();
    const hash = await hashRefreshSecret(secret);
    const token = buildRefreshToken('507f1f77bcf86cd799439011', secret);

    const parsed = parseRefreshToken(token);
    expect(parsed.sessionId).toBe('507f1f77bcf86cd799439011');
    expect(parsed.secret).toBe(secret);

    const matches = await compareRefreshSecret(parsed.secret, hash);
    expect(matches).toBe(true);
  });

  it('rejects a tampered secret', async () => {
    const secret = generateRefreshSecret();
    const hash = await hashRefreshSecret(secret);
    const matches = await compareRefreshSecret('a-completely-different-secret', hash);
    expect(matches).toBe(false);
  });

  it('parseRefreshToken returns null for malformed input', () => {
    expect(parseRefreshToken('no-dot-here')).toBeNull();
    expect(parseRefreshToken('')).toBeNull();
    expect(parseRefreshToken(undefined)).toBeNull();
  });

  it('two generated secrets are never equal', () => {
    expect(generateRefreshSecret()).not.toBe(generateRefreshSecret());
  });
});

describe('access token (JWT) utilities', () => {
  it('signs and verifies a token round-trip', () => {
    const token = signAccessToken({ adminId: '507f1f77bcf86cd799439011', sessionId: '507f1f77bcf86cd799439099' });
    const payload = verifyAccessToken(token);
    expect(payload.sub).toBe('507f1f77bcf86cd799439011');
    expect(payload.sid).toBe('507f1f77bcf86cd799439099');
  });

  it('throws on a tampered token', () => {
    const token = signAccessToken({ adminId: 'abc', sessionId: 'def' });
    const tampered = token.slice(0, -2) + 'xx';
    expect(() => verifyAccessToken(tampered)).toThrow();
  });
});
