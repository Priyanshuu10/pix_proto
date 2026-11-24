import instagramRepository from './instagram.repository.js';
import ApiError from '../../utils/ApiError.js';

async function getById(id) {
  const account = await instagramRepository.findById(id);
  if (!account) throw ApiError.notFound('Instagram account not found');
  return account;
}

async function list({ search, status, username, from, to, sort, page, limit }) {
  const [accounts, total] = await instagramRepository.list({
    search,
    status,
    username,
    from,
    to,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    accounts,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function getStats() {
  const [total, connected, disconnected] = await Promise.all([
    instagramRepository.countAll(),
    instagramRepository.countByStatus('connected'),
    instagramRepository.countByStatus('disconnected'),
  ]);

  return { total, connected, disconnected };
}

async function create(payload) {
  return instagramRepository.create(payload);
}

async function update(id, payload) {
  await getById(id);
  return instagramRepository.updateById(id, payload);
}

async function remove(id) {
  await getById(id);
  return instagramRepository.removeById(id);
}

async function disconnect(id) {
  await getById(id);
  return instagramRepository.updateById(id, { status: 'disconnected' });
}

export default {
  getById,
  list,
  getStats,
  create,
  update,
  remove,
  disconnect,
};
