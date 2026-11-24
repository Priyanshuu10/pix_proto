import { Router } from 'express';
import * as productController from '../controllers/product.controller.js';
import authenticate from '../middleware/authenticate.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { uploadProductImages } from '../middleware/upload.js';
import { PERMISSIONS } from '../constants/permissions.js';
import {
  productIdValidator,
  listProductsValidator,
  createProductValidator,
  updateProductValidator,
  changeStatusValidator,
  updateInventoryValidator,
  bulkActionValidator,
  reorderImagesValidator,
  removeImageValidator,
} from '../validators/product.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.PRODUCTS_READ), listProductsValidator, validate, productController.listProducts);

// Fixed sub-paths must be registered before the generic '/:productId' GET
// so 'bulk' is never captured as a productId param.
router.post(
  '/bulk',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  bulkActionValidator,
  validate,
  productController.bulkProductAction
);

router.get('/:productId', authorize(PERMISSIONS.PRODUCTS_READ), productIdValidator, validate, productController.getProduct);

router.post('/', authorize(PERMISSIONS.PRODUCTS_WRITE), createProductValidator, validate, productController.createProduct);

router.put(
  '/:productId',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  updateProductValidator,
  validate,
  productController.updateProduct
);

router.patch(
  '/:productId/status',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  changeStatusValidator,
  validate,
  productController.changeProductStatus
);

router.patch(
  '/:productId/inventory',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  updateInventoryValidator,
  validate,
  productController.updateProductInventory
);

router.delete(
  '/:productId',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  productIdValidator,
  validate,
  productController.deleteProduct
);

router.post(
  '/:productId/images',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  productIdValidator,
  validate,
  uploadProductImages,
  productController.uploadProductImages
);

router.delete(
  '/:productId/images/:imageId',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  removeImageValidator,
  validate,
  productController.deleteProductImage
);

router.put(
  '/:productId/images/reorder',
  authorize(PERMISSIONS.PRODUCTS_WRITE),
  reorderImagesValidator,
  validate,
  productController.reorderProductImages
);

export default router;
