import mongoose from 'mongoose';
import productRepository from '../repositories/product.repository.js';
import categoryRepository from '../repositories/category.repository.js';
import cloudinaryService from './cloudinary.service.js';
import ApiError from '../utils/ApiError.js';

const BULK_ACTIONS = ['mark_active', 'mark_draft', 'delete'];
const MAX_IMAGES = 6;

function buildListFilter({ categoryId, status, stockState }) {
  const filter = {};
  if (categoryId) filter.category = categoryId;
  if (status) filter.status = status;
  if (stockState) filter.stockState = stockState;
  return filter;
}

async function assertCategoryExists(categoryId) {
  const category = await categoryRepository.findById(categoryId);
  if (!category) throw ApiError.badRequest('categoryId does not reference an existing category');
  return category;
}

async function assertSkuAvailable(sku, excludeId = null) {
  const existing = await productRepository.findBySku(sku, excludeId);
  if (existing) throw ApiError.conflict(`SKU "${sku.toUpperCase()}" is already in use`);
}

async function list({ search, categoryId, status, stockState, sort, page = 1, limit = 20 }) {
  const filter = buildListFilter({ categoryId, status, stockState });
  const [products, total] = await productRepository.list({
    filter,
    search,
    sort,
    page: Number(page),
    limit: Number(limit),
  });
  return {
    products,
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

async function getById(id) {
  const product = await productRepository.findById(id);
  if (!product) throw ApiError.notFound('Product not found');
  return product;
}

function mapProductBody(body) {
  return {
    name: body.name,
    description: body.description,
    category: body.categoryId,
    subCategory: body.subCategory || '',
    tags: body.tags || [],
    status: body.status || 'draft',
    pricing: {
      originalPrice: body.pricing?.originalPrice,
      discountedPrice: body.pricing?.discountedPrice,
      taxRate: body.pricing?.taxRate ?? 18,
      gstIncluded: body.pricing?.gstIncluded ?? true,
    },
    inventory: {
      sku: body.inventory?.sku,
      stock: body.inventory?.stock ?? 0,
      lowStockThreshold: body.inventory?.lowStockThreshold ?? 10,
    },
    variants: {
      sizes: body.variants?.sizes || [],
      colors: body.variants?.colors || [],
    },
    shipping: {
      weightGrams: body.shipping?.weightGrams ?? null,
      lengthCm: body.shipping?.lengthCm ?? null,
      widthCm: body.shipping?.widthCm ?? null,
      heightCm: body.shipping?.heightCm ?? null,
      isFragile: body.shipping?.isFragile ?? false,
    },
    seo: {
      metaTitle: body.seo?.metaTitle || '',
      metaDescription: body.seo?.metaDescription || '',
      slug: body.seo?.slug || '',
    },
  };
}

async function create(body) {
  await assertCategoryExists(body.categoryId);
  await assertSkuAvailable(body.inventory?.sku);
  return productRepository.create(mapProductBody(body));
}

async function update(id, body) {
  const product = await getById(id);
  const existing = product.toObject();

  if (body.categoryId && body.categoryId !== String(existing.category?._id || existing.category)) {
    await assertCategoryExists(body.categoryId);
  }
  if (body.inventory?.sku && body.inventory.sku.toUpperCase() !== existing.inventory.sku) {
    await assertSkuAvailable(body.inventory.sku, id);
  }

  const updatePayload = mapProductBody({
    ...body,
    categoryId: body.categoryId || String(existing.category?._id || existing.category),
    inventory: { ...existing.inventory, ...(body.inventory || {}) },
    pricing: { ...existing.pricing, ...(body.pricing || {}) },
    shipping: { ...existing.shipping, ...(body.shipping || {}) },
    seo: { ...existing.seo, ...(body.seo || {}) },
    variants: { ...existing.variants, ...(body.variants || {}) },
  });
  return productRepository.updateById(id, updatePayload);
}

async function changeStatus(id, status) {
  await getById(id);
  return productRepository.updateById(id, { status });
}

async function updateInventory(id, { stock, lowStockThreshold }) {
  const product = await getById(id);
  const updatePayload = {
    inventory: {
      sku: product.inventory.sku,
      stock: stock ?? product.inventory.stock,
      lowStockThreshold: lowStockThreshold ?? product.inventory.lowStockThreshold,
    },
  };
  return productRepository.updateById(id, updatePayload);
}

async function remove(id) {
  await getById(id);
  await productRepository.softDeleteById(id);
}

async function bulkAction({ ids, action }) {
  if (!BULK_ACTIONS.includes(action)) {
    throw ApiError.badRequest(`Unsupported bulk action "${action}"`);
  }
  const validIds = ids.filter((id) => mongoose.isValidObjectId(id));
  if (validIds.length === 0) {
    throw ApiError.badRequest('No valid product ids were provided');
  }

  let result;
  if (action === 'mark_active') {
    result = await productRepository.bulkSetStatus(validIds, 'active');
  } else if (action === 'mark_draft') {
    result = await productRepository.bulkSetStatus(validIds, 'draft');
  } else {
    result = await productRepository.bulkSoftDelete(validIds);
  }
  return { matched: result.matchedCount, modified: result.modifiedCount };
}

async function addImages(id, files) {
  const product = await getById(id);
  if (!files || files.length === 0) {
    throw ApiError.badRequest('At least one image file is required');
  }
  if (product.images.length + files.length > MAX_IMAGES) {
    throw ApiError.badRequest(
      `A product cannot have more than ${MAX_IMAGES} images (currently has ${product.images.length})`
    );
  }
  const uploaded = await cloudinaryService.uploadProductImages(files);
  const startOrder = product.images.length;
  const newImages = uploaded.map((img, idx) => ({ ...img, order: startOrder + idx }));
  product.images.push(...newImages);
  await product.save();
  return product;
}

async function removeImage(id, imageId) {
  const product = await getById(id);
  const image = product.images.id(imageId);
  if (!image) throw ApiError.notFound('Image not found on this product');
  await cloudinaryService.destroyImage(image.publicId);
  product.images.pull(imageId);
  product.images.forEach((img, idx) => {
    img.order = idx;
  });
  await product.save();
  return product;
}

async function reorderImages(id, imageIds) {
  const product = await getById(id);
  const currentIds = product.images.map((img) => String(img._id));

  const sameSet =
    currentIds.length === imageIds.length && currentIds.every((cid) => imageIds.includes(cid));
  if (!sameSet) {
    throw ApiError.badRequest('imageIds must contain exactly the current image ids for this product');
  }

  const byId = new Map(product.images.map((img) => [String(img._id), img]));
  product.images = imageIds.map((imgId, idx) => {
    const img = byId.get(imgId);
    img.order = idx;
    return img;
  });
  await product.save();
  return product;
}

export default {
  list,
  getById,
  create,
  update,
  changeStatus,
  updateInventory,
  remove,
  bulkAction,
  addImages,
  removeImage,
  reorderImages,
};
