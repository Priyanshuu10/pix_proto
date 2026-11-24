import customerRepository from './customer.repository.js';
import ApiError from '../../utils/ApiError.js';

async function getById(id) {
  const customer = await customerRepository.findById(id);
  if (!customer) throw ApiError.notFound('Customer not found');
  return customer;
}

async function list({ search, status, sort, page, limit }) {
  const [customers, total] = await customerRepository.list({
    search,
    status,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    customers,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function getStats() {
  const [total, active, blocked] = await Promise.all([
    customerRepository.countAll(),
    customerRepository.countByStatus('active'),
    customerRepository.countByStatus('blocked'),
  ]);

  return { total, active, blocked };
}

async function updateStatus(id, status, reason) {
  const customer = await getById(id);
  const update = { status };
  if (reason) {
    update.$push = { activity: { type: 'status_update', message: reason } };
  }
  return customerRepository.updateById(id, update);
}

async function getOrders(id) {
  await getById(id);
  return [];
}

async function getAddresses(id) {
  const customer = await getById(id);
  return customer.addresses || [];
}

async function addAddress(id, payload) {
  const customer = await getById(id);
  const addresses = [...(customer.addresses || []), payload];
  return customerRepository.updateById(id, { addresses });
}

async function updateAddress(id, addressId, payload) {
  const customer = await getById(id);
  const addresses = (customer.addresses || []).map((address) =>
    String(address._id) === String(addressId) ? { ...address.toObject(), ...payload } : address
  );
  return customerRepository.updateById(id, { addresses });
}

async function deleteAddress(id, addressId) {
  const customer = await getById(id);
  const addresses = (customer.addresses || []).filter((address) => String(address._id) !== String(addressId));
  return customerRepository.updateById(id, { addresses });
}

async function getActivity(id) {
  const customer = await getById(id);
  return customer.activity || [];
}

async function getNotes(id) {
  const customer = await getById(id);
  return customer.notes || [];
}

async function addNote(id, text, adminId) {
  const customer = await getById(id);
  const notes = [...(customer.notes || []), { text, createdBy: adminId }];
  return customerRepository.updateById(id, { notes });
}

async function sendEmail(id) {
  await getById(id);
  return { sent: true, customerId: id };
}

async function exportCustomers() {
  return { exported: true, format: 'csv' };
}

export default {
  list,
  getById,
  getStats,
  updateStatus,
  getOrders,
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  getActivity,
  getNotes,
  addNote,
  sendEmail,
  exportCustomers,
};
