import { body, param, query } from 'express-validator';

const SORT_VALUES = [
  'createdAt:desc',
  'createdAt:asc',
  'price:asc',
  'price:desc',
  'name:asc',
  'name:desc',
  'stock:asc',
  'stock:desc',
];

export const productIdValidator = [param('productId').isMongoId().withMessage('Invalid product id')];

export const listProductsValidator = [
  query('search').optional().trim().isLength({ max: 100 }),
  query('categoryId').optional().isMongoId().withMessage('Invalid categoryId'),
  query('status').optional().isIn(['draft', 'active', 'archived']),
  query('stockState').optional().isIn(['in_stock', 'low_stock', 'out_of_stock']),
  query('sort').optional().isIn(SORT_VALUES),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

const pricingRules = (prefix = 'pricing') => [
  body(`${prefix}.originalPrice`)
    .exists()
    .withMessage('pricing.originalPrice is required')
    .bail()
    .isFloat({ min: 0 })
    .withMessage('pricing.originalPrice must be a non-negative number'),
  body(`${prefix}.discountedPrice`)
    .optional()
    .isFloat({ min: 0 })
    .withMessage('pricing.discountedPrice must be a non-negative number'),
  body(`${prefix}.taxRate`).optional().isIn([0, 5, 12, 18, 28]).withMessage('Invalid tax rate'),
  body(`${prefix}.gstIncluded`).optional().isBoolean(),
];

const inventoryRules = () => [
  body('inventory.sku').trim().isLength({ min: 2, max: 40 }).withMessage('inventory.sku is required'),
  body('inventory.stock').optional().isInt({ min: 0 }).withMessage('inventory.stock must be >= 0'),
  body('inventory.lowStockThreshold').optional().isInt({ min: 0 }),
];

const variantRules = () => [
  body('variants.sizes').optional().isArray().withMessage('variants.sizes must be an array'),
  body('variants.sizes.*').optional().isString().trim().isLength({ min: 1, max: 10 }),
  body('variants.colors').optional().isArray().withMessage('variants.colors must be an array'),
  body('variants.colors.*.name').optional().isString().trim().isLength({ min: 1, max: 40 }),
  body('variants.colors.*.hex')
    .optional()
    .matches(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
    .withMessage('variants.colors.*.hex must be a valid hex code'),
];

const shippingRules = () => [
  body('shipping.weightGrams').optional().isFloat({ min: 0 }),
  body('shipping.lengthCm').optional().isFloat({ min: 0 }),
  body('shipping.widthCm').optional().isFloat({ min: 0 }),
  body('shipping.heightCm').optional().isFloat({ min: 0 }),
  body('shipping.isFragile').optional().isBoolean(),
];

const seoRules = () => [
  body('seo.metaTitle').optional().trim().isLength({ max: 70 }),
  body('seo.metaDescription').optional().trim().isLength({ max: 160 }),
  body('seo.slug').optional().trim().isLength({ max: 160 }),
];

export const createProductValidator = [
  body('name').trim().isLength({ min: 2, max: 150 }).withMessage('Name must be 2-150 characters'),
  body('description').trim().isLength({ min: 1, max: 5000 }).withMessage('Description is required'),
  body('categoryId').isMongoId().withMessage('categoryId is required and must be a valid id'),
  body('subCategory').optional().trim().isLength({ max: 80 }),
  body('tags').optional().isArray().withMessage('tags must be an array'),
  body('tags.*').optional().isString().trim(),
  body('status').optional().isIn(['draft', 'active', 'archived']),
  ...pricingRules(),
  ...inventoryRules(),
  ...variantRules(),
  ...shippingRules(),
  ...seoRules(),
];

// PUT /products/:productId — treated as an update-in-place (like PATCH),
// not a strict full replace, so every field stays optional and only
// validated when present. Callers should still send the full form data,
// as the frontend does; this simply avoids forcing every field on every
// save when e.g. images or inventory are updated through their own
// dedicated endpoints instead.
export const updateProductValidator = [
  ...productIdValidator,
  body('name').optional().trim().isLength({ min: 2, max: 150 }),
  body('description').optional().trim().isLength({ min: 1, max: 5000 }),
  body('categoryId').optional().isMongoId().withMessage('Invalid categoryId'),
  body('subCategory').optional().trim().isLength({ max: 80 }),
  body('tags').optional().isArray(),
  body('tags.*').optional().isString().trim(),
  body('status').optional().isIn(['draft', 'active', 'archived']),
  body('pricing.originalPrice').optional().isFloat({ min: 0 }),
  body('pricing.discountedPrice').optional().isFloat({ min: 0 }),
  body('pricing.taxRate').optional().isIn([0, 5, 12, 18, 28]),
  body('pricing.gstIncluded').optional().isBoolean(),
  body('inventory.sku').optional().trim().isLength({ min: 2, max: 40 }),
  body('inventory.stock').optional().isInt({ min: 0 }),
  body('inventory.lowStockThreshold').optional().isInt({ min: 0 }),
  ...variantRules(),
  ...shippingRules(),
  ...seoRules(),
];

export const changeStatusValidator = [
  ...productIdValidator,
  body('status').isIn(['draft', 'active', 'archived']).withMessage('status must be draft, active, or archived'),
];

export const updateInventoryValidator = [
  ...productIdValidator,
  body('stock').optional().isInt({ min: 0 }).withMessage('stock must be a non-negative integer'),
  body('lowStockThreshold').optional().isInt({ min: 0 }),
];

export const bulkActionValidator = [
  body('ids').isArray({ min: 1 }).withMessage('ids must be a non-empty array'),
  body('ids.*').isMongoId().withMessage('Each id must be a valid product id'),
  body('action')
    .isIn(['mark_active', 'mark_draft', 'delete'])
    .withMessage('action must be mark_active, mark_draft, or delete'),
];

export const reorderImagesValidator = [
  ...productIdValidator,
  body('imageIds').isArray({ min: 1 }).withMessage('imageIds must be a non-empty array'),
  body('imageIds.*').isMongoId().withMessage('Each imageId must be a valid id'),
];

export const removeImageValidator = [
  param('productId').isMongoId().withMessage('Invalid product id'),
  param('imageId').isMongoId().withMessage('Invalid image id'),
];

export default {
  productIdValidator,
  listProductsValidator,
  createProductValidator,
  updateProductValidator,
  changeStatusValidator,
  updateInventoryValidator,
  bulkActionValidator,
  reorderImagesValidator,
  removeImageValidator,
};
