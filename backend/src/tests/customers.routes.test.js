import request from 'supertest';
import app from '../app.js';

describe('Customers routes — guard behavior', () => {
  it('GET /customers without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/customers');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('GET /customers/stats without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/customers/stats');
    expect(res.status).toBe(401);
  });

  it('PATCH /customers/:customerId/status without auth is rejected', async () => {
    const res = await request(app)
      .patch('/api/v1/customers/64b111111111111111111111/status')
      .send({ status: 'active' });
    expect(res.status).toBe(401);
  });
});
