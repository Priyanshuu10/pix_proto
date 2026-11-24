import { jest } from '@jest/globals';
import authorize from '../middleware/authorize.js';
import { PERMISSIONS } from '../constants/permissions.js';

function mockReq(permissions) {
  return { admin: { role: { permissions } } };
}

describe('authorize middleware', () => {
  it('calls next() with no error when the admin has the required permission', () => {
    const req = mockReq([PERMISSIONS.PRODUCTS_READ]);
    const next = jest.fn();
    authorize(PERMISSIONS.PRODUCTS_READ)(req, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('calls next() with a 403 ApiError when the permission is missing', () => {
    const req = mockReq([PERMISSIONS.ORDERS_READ]);
    const next = jest.fn();
    authorize(PERMISSIONS.PRODUCTS_READ)(req, {}, next);
    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 403 }));
  });

  it('requires ALL listed permissions by default', () => {
    const req = mockReq([PERMISSIONS.PRODUCTS_READ]);
    const next = jest.fn();
    authorize(PERMISSIONS.PRODUCTS_READ, PERMISSIONS.PRODUCTS_WRITE)(req, {}, next);
    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 403 }));
  });

  it('requires ANY listed permission when { any: true } is passed', () => {
    const req = mockReq([PERMISSIONS.PRODUCTS_WRITE]);
    const next = jest.fn();
    authorize(PERMISSIONS.PRODUCTS_READ, PERMISSIONS.PRODUCTS_WRITE, { any: true })(req, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('rejects when req.admin is missing entirely', () => {
    const next = jest.fn();
    authorize(PERMISSIONS.PRODUCTS_READ)({}, {}, next);
    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 401 }));
  });
});
