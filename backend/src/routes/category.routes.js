import { Router } from 'express';
import * as categoryController from '../controllers/category.controller.js';
import authenticate from '../middleware/authenticate.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { PERMISSIONS } from '../constants/permissions.js';
import {
  categoryIdValidator,
  listCategoriesValidator,
  createCategoryValidator,
  updateCategoryValidator,
} from '../validators/category.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.CATEGORIES_READ), listCategoriesValidator, validate, categoryController.listCategories);
router.get('/:id', authorize(PERMISSIONS.CATEGORIES_READ), categoryIdValidator, validate, categoryController.getCategory);
router.post('/', authorize(PERMISSIONS.CATEGORIES_WRITE), createCategoryValidator, validate, categoryController.createCategory);
router.patch('/:id', authorize(PERMISSIONS.CATEGORIES_WRITE), updateCategoryValidator, validate, categoryController.updateCategory);
router.delete('/:id', authorize(PERMISSIONS.CATEGORIES_WRITE), categoryIdValidator, validate, categoryController.deleteCategory);

export default router;
