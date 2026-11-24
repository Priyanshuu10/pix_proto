import settingsRepository from './settings.repository.js';
import ApiError from '../../utils/ApiError.js';

async function getById(id) {
  const setting = await settingsRepository.findById(id);
  if (!setting) throw ApiError.notFound('Setting not found');
  return setting;
}

async function getByKey(key) {
  const setting = await settingsRepository.findByKey(key);
  if (!setting) throw ApiError.notFound('Setting not found');
  return setting;
}

async function list({ search, group, key, from, to, sort, page, limit }) {
  const [settings, total] = await settingsRepository.list({
    search,
    group,
    key,
    from,
    to,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    settings,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function create(payload) {
  return settingsRepository.create(payload);
}

async function update(id, payload) {
  await getById(id);
  return settingsRepository.updateById(id, payload);
}

async function remove(id) {
  await getById(id);
  return settingsRepository.removeById(id);
}

export default {
  getById,
  getByKey,
  list,
  create,
  update,
  remove,
};
