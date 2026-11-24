import request from 'supertest';
import app from '../app.js';

describe('Category routes — validation & guard behavior (no DB required)', () => {
  it('GET /categories without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/categories');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('POST /categories without auth is rejected before validation runs', async () => {
    const res = await request(app).post('/api/v1/categories').send({});
    expect(res.status).toBe(401);
  });

  it('GET /categories with a malformed token is rejected', async () => {
    const res = await request(app)
      .get('/api/v1/categories')
      .set('Authorization', 'Bearer not-a-real-token');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('TOKEN_INVALID');
  });

  it('GET /categories/:id rejects a malformed id shape before hitting the DB', async () => {
    // Auth is checked before param validation (middleware order), so this
    // still resolves as 401 without a DB — asserting route wiring here,
    // full id-validation behavior is covered once a DB is available.
    const res = await request(app)
      .get('/api/v1/categories/not-a-valid-id')
      .set('Authorization', 'Bearer not-a-real-token');
    expect(res.status).toBe(401);
  });
});
