import customerService from './customer.service.js';
import sendSuccess from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';

export const listCustomers = asyncHandler(async (req, res) => {
  const { search, status, sort, page, limit } = req.query;
  const { customers, meta } = await customerService.list({ search, status, sort, page, limit });
  sendSuccess(res, { data: customers, meta });
});

export const getCustomerStats = asyncHandler(async (req, res) => {
  const stats = await customerService.getStats();
  sendSuccess(res, { data: stats });
});

export const getCustomer = asyncHandler(async (req, res) => {
  const customer = await customerService.getById(req.params.customerId);
  sendSuccess(res, { data: customer });
});

export const updateCustomerStatus = asyncHandler(async (req, res) => {
  const customer = await customerService.updateStatus(req.params.customerId, req.body.status, req.body.reason);
  sendSuccess(res, { data: customer });
});

export const getCustomerOrders = asyncHandler(async (req, res) => {
  const orders = await customerService.getOrders(req.params.customerId);
  sendSuccess(res, { data: orders });
});

export const getCustomerAddresses = asyncHandler(async (req, res) => {
  const addresses = await customerService.getAddresses(req.params.customerId);
  sendSuccess(res, { data: addresses });
});

export const addCustomerAddress = asyncHandler(async (req, res) => {
  const customer = await customerService.addAddress(req.params.customerId, req.body);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: customer });
});

export const updateCustomerAddress = asyncHandler(async (req, res) => {
  const customer = await customerService.updateAddress(req.params.customerId, req.params.addressId, req.body);
  sendSuccess(res, { data: customer });
});

export const deleteCustomerAddress = asyncHandler(async (req, res) => {
  const customer = await customerService.deleteAddress(req.params.customerId, req.params.addressId);
  sendSuccess(res, { data: customer });
});

export const getCustomerActivity = asyncHandler(async (req, res) => {
  const activity = await customerService.getActivity(req.params.customerId);
  sendSuccess(res, { data: activity });
});

export const getCustomerNotes = asyncHandler(async (req, res) => {
  const notes = await customerService.getNotes(req.params.customerId);
  sendSuccess(res, { data: notes });
});

export const addCustomerNote = asyncHandler(async (req, res) => {
  const customer = await customerService.addNote(req.params.customerId, req.body.text, req.admin._id);
  sendSuccess(res, { statusCode: HTTP_STATUS.CREATED, data: customer });
});

export const sendCustomerEmail = asyncHandler(async (req, res) => {
  const result = await customerService.sendEmail(req.params.customerId, req.body);
  sendSuccess(res, { data: result });
});

export const exportCustomers = asyncHandler(async (req, res) => {
  const exportResult = await customerService.exportCustomers();
  sendSuccess(res, { data: exportResult });
});

export default {
  listCustomers,
  getCustomerStats,
  getCustomer,
  updateCustomerStatus,
  getCustomerOrders,
  getCustomerAddresses,
  addCustomerAddress,
  updateCustomerAddress,
  deleteCustomerAddress,
  getCustomerActivity,
  getCustomerNotes,
  addCustomerNote,
  sendCustomerEmail,
  exportCustomers,
};
