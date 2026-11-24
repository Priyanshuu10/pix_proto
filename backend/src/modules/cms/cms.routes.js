import { Router } from 'express';
import * as cmsController from './cms.controller.js';
import authenticate from '../../middleware/authenticate.js';
import authorize from '../../middleware/authorize.js';
import validate from '../../middleware/validate.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { listPagesValidator, createPageValidator, updatePageValidator, pageIdValidator } from './cms.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(PERMISSIONS.CMS_READ), listPagesValidator, validate, cmsController.listPages);
router.get('/stats', authorize(PERMISSIONS.CMS_READ), cmsController.getPageStats);
router.get('/:pageId', authorize(PERMISSIONS.CMS_READ), pageIdValidator, validate, cmsController.getPage);
router.post('/', authorize(PERMISSIONS.CMS_WRITE), createPageValidator, validate, cmsController.createPage);
router.put('/:pageId', authorize(PERMISSIONS.CMS_WRITE), updatePageValidator, validate, cmsController.updatePage);
router.delete('/:pageId', authorize(PERMISSIONS.CMS_WRITE), pageIdValidator, validate, cmsController.deletePage);

export default router;
