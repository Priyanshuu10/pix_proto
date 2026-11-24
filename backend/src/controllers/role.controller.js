import roleService from '../services/role.service.js';
import sendSuccess from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const listRoles = asyncHandler(async (req, res) => {
  const roles = await roleService.list();
  sendSuccess(res, { data: roles });
});

export const getRole = asyncHandler(async (req, res) => {
  const role = await roleService.getById(req.params.id);
  sendSuccess(res, { data: role });
});

export const createRole = asyncHandler(async (req, res) => {
  const role = await roleService.create(req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: role });
});

export const updateRole = asyncHandler(async (req, res) => {
  const role = await roleService.update(req.params.id, req.body);
  sendSuccess(res, { data: role });
});

export const deleteRole = asyncHandler(async (req, res) => {
  await roleService.remove(req.params.id);
  sendSuccess(res, { data: { deleted: true } });
});

export default { listRoles, getRole, createRole, updateRole, deleteRole };
