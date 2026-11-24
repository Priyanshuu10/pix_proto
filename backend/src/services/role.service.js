import roleRepository from '../repositories/role.repository.js';
import adminRepository from '../repositories/admin.repository.js';
import ApiError from '../utils/ApiError.js';

async function list() {
  return roleRepository.findAll();
}

async function getById(id) {
  const role = await roleRepository.findById(id);
  if (!role) throw ApiError.notFound('Role not found');
  return role;
}

async function create(data) {
  const existing = await roleRepository.findByName(data.name);
  if (existing) {
    throw ApiError.conflict(`A role named "${data.name}" already exists`);
  }
  return roleRepository.create({
    name: data.name,
    description: data.description || '',
    permissions: data.permissions || [],
    isSystem: false,
  });
}

async function update(id, data) {
  const role = await getById(id);
  if (role.isSystem) {
    throw ApiError.forbidden('System roles cannot be modified');
  }
  if (data.name && data.name !== role.name) {
    const existing = await roleRepository.findByName(data.name);
    if (existing) throw ApiError.conflict(`A role named "${data.name}" already exists`);
  }
  return roleRepository.updateById(id, {
    name: data.name ?? role.name,
    description: data.description ?? role.description,
    permissions: data.permissions ?? role.permissions,
  });
}

async function remove(id) {
  const role = await getById(id);
  if (role.isSystem) {
    throw ApiError.forbidden('System roles cannot be deleted');
  }
  const [assignedAdmin] = await adminRepository.list({ filter: { role: id }, limit: 1 }).then(([docs]) => docs);
  if (assignedAdmin) {
    throw ApiError.conflict('This role is still assigned to one or more admins and cannot be deleted');
  }
  await roleRepository.deleteById(id);
}

export default { list, getById, create, update, remove };
