import mongoose from 'mongoose';
import Product from '../models/Product.js';

function buildProduct(overrides = {}) {
  return new Product({
    name: 'Silk Slip Dress',
    description: 'A long-form description of the dress.',
    category: new mongoose.Types.ObjectId(),
    pricing: { originalPrice: 8900, discountedPrice: 7200 },
    inventory: { sku: 'sau-1002', stock: 8, lowStockThreshold: 10 },
    ...overrides,
  });
}

describe('Product model — derived fields (in-memory, no DB connection required)', () => {
  it('derives stockState "low_stock" when stock is above 0 but at/under the threshold', async () => {
    const product = buildProduct();
    await product.validate();
    expect(product.stockState).toBe('low_stock');
  });

  it('derives stockState "out_of_stock" when stock is 0', async () => {
    const product = buildProduct({ inventory: { sku: 'SAU-2', stock: 0, lowStockThreshold: 10 } });
    await product.validate();
    expect(product.stockState).toBe('out_of_stock');
  });

  it('derives stockState "in_stock" when stock is comfortably above the threshold', async () => {
    const product = buildProduct({ inventory: { sku: 'SAU-3', stock: 50, lowStockThreshold: 10 } });
    await product.validate();
    expect(product.stockState).toBe('in_stock');
  });

  it('auto-generates a URL-safe slug from the name when seo.slug is not provided', async () => {
    const product = buildProduct({ name: 'Midnight Velvet Suit!' });
    await product.validate();
    expect(product.seo.slug).toBe('midnight-velvet-suit');
  });

  it('uppercases the SKU for consistent uniqueness checks', async () => {
    const product = buildProduct();
    await product.validate();
    expect(product.inventory.sku).toBe('SAU-1002');
  });

  it('rejects a discounted price greater than the original price', async () => {
    const product = buildProduct({ pricing: { originalPrice: 100, discountedPrice: 150 } });
    await expect(product.validate()).rejects.toThrow(/Discounted price cannot exceed original price/);
  });

  it('rejects more than 6 images', async () => {
    const product = buildProduct({
      images: Array.from({ length: 7 }, (_, i) => ({
        url: `https://example.com/${i}.jpg`,
        publicId: `pid-${i}`,
        order: i,
      })),
    });
    await expect(product.validate()).rejects.toThrow(/cannot have more than 6 images/);
  });

  it('rejects a missing required field (description)', async () => {
    const product = buildProduct({ description: undefined });
    await expect(product.validate()).rejects.toThrow();
  });
});
