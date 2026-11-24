import request from 'supertest';
import app from '../app.js';

describe('Shipping routes — guard behavior', () => {
  it('GET /shipping without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/shipping');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });
});
