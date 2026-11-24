import { Router } from 'express';
import * as instagramController from './instagram.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { listInstagramValidator, createInstagramValidator, updateInstagramValidator, accountIdValidator } from './instagram.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.INSTAGRAM_MANAGE), listInstagramValidator, validate, instagramController.listInstagramAccounts);
router.get('/stats', authorize(PERMISSIONS.INSTAGRAM_MANAGE), instagramController.getInstagramStats);
router.get('/:accountId', authorize(PERMISSIONS.INSTAGRAM_MANAGE), accountIdValidator, validate, instagramController.getInstagramAccount);
router.post('/', authorize(PERMISSIONS.INSTAGRAM_MANAGE), createInstagramValidator, validate, instagramController.createInstagramAccount);
router.put('/:accountId', authorize(PERMISSIONS.INSTAGRAM_MANAGE), updateInstagramValidator, validate, instagramController.updateInstagramAccount);
router.post('/:accountId/disconnect', authorize(PERMISSIONS.INSTAGRAM_MANAGE), accountIdValidator, validate, instagramController.disconnectInstagramAccount);
router.delete('/:accountId', authorize(PERMISSIONS.INSTAGRAM_MANAGE), accountIdValidator, validate, instagramController.deleteInstagramAccount);

export default router;
