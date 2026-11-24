import request from 'supertest';
import app from '../app.js';

describe('Product routes — validation & guard behavior (no DB required)', () => {
  it('GET /products without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/products');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('POST /products without auth is rejected before validation runs', async () => {
    const res = await request(app).post('/api/v1/products').send({});
    expect(res.status).toBe(401);
  });

  it('POST /products/bulk without auth is rejected (and is not swallowed by :productId routing)', async () => {
    const res = await request(app).post('/api/v1/products/bulk').send({ ids: [], action: 'delete' });
    expect(res.status).toBe(401);
  });

  it('GET /products/:productId without auth is rejected', async () => {
    const res = await request(app).get('/api/v1/products/64b111111111111111111111');
    expect(res.status).toBe(401);
  });

  it('PATCH /products/:productId/status without auth is rejected', async () => {
    const res = await request(app)
      .patch('/api/v1/products/64b111111111111111111111/status')
      .send({ status: 'active' });
    expect(res.status).toBe(401);
  });

  it('POST /products/:productId/images without auth is rejected before multer runs', async () => {
    const res = await request(app).post('/api/v1/products/64b111111111111111111111/images');
    expect(res.status).toBe(401);
  });

  it('PUT /products/:productId/images/reorder without auth is rejected', async () => {
    const res = await request(app)
      .put('/api/v1/products/64b111111111111111111111/images/reorder')
      .send({ imageIds: [] });
    expect(res.status).toBe(401);
  });

  it('GET /products with a malformed token is rejected', async () => {
    const res = await request(app).get('/api/v1/products').set('Authorization', 'Bearer not-a-real-token');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('TOKEN_INVALID');
  });
});
