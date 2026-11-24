import { Router } from 'express';
import * as roleController from '../controllers/role.controller.js';
import authenticate from '../middleware/authenticate.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { PERMISSIONS } from '../constants/permissions.js';
import { roleIdValidator, createRoleValidator, updateRoleValidator } from '../validators/role.validator.js';

const router = Router();

router.use(authenticate, authorize(PERMISSIONS.ROLES_MANAGE));

router.get('/', roleController.listRoles);
router.get('/:id', roleIdValidator, validate, roleController.getRole);
router.post('/', createRoleValidator, validate, roleController.createRole);
router.patch('/:id', updateRoleValidator, validate, roleController.updateRole);
router.delete('/:id', roleIdValidator, validate, roleController.deleteRole);

export default router;
