import request from 'supertest';
import app from '../app.js';

describe('Orders routes — guard behavior', () => {
  it('GET /orders without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/orders');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('POST /orders/bulk/status without auth is rejected', async () => {
    const res = await request(app).post('/api/v1/orders/bulk/status').send({ ids: [], status: 'shipped' });
    expect(res.status).toBe(401);
  });

  it('PATCH /orders/:orderId/status without auth is rejected', async () => {
    const res = await request(app)
      .patch('/api/v1/orders/64b111111111111111111111/status')
      .send({ status: 'processing' });
    expect(res.status).toBe(401);
  });
});
