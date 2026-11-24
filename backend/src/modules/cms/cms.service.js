import cmsRepository from './cms.repository.js';
import ApiError from '../../utils/ApiError.js';

async function getById(id) {
  const page = await cmsRepository.findById(id);
  if (!page) throw ApiError.notFound('CMS page not found');
  return page;
}

async function list({ search, status, pageType, slug, from, to, sort, page, limit }) {
  const [pages, total] = await cmsRepository.list({
    search,
    status,
    pageType,
    slug,
    from,
    to,
    sort,
    page: Number(page || 1),
    limit: Number(limit || 20),
  });

  return {
    pages,
    meta: {
      page: Number(page || 1),
      limit: Number(limit || 20),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(limit || 20))),
    },
  };
}

async function getStats() {
  const [total, published, draft, archived] = await Promise.all([
    cmsRepository.countAll(),
    cmsRepository.countByStatus('published'),
    cmsRepository.countByStatus('draft'),
    cmsRepository.countByStatus('archived'),
  ]);

  return { total, published, draft, archived };
}

async function create(payload) {
  return cmsRepository.create(payload);
}

async function update(id, payload) {
  await getById(id);
  return cmsRepository.updateById(id, payload);
}

async function remove(id) {
  await getById(id);
  return cmsRepository.removeById(id);
}

export default {
  getById,
  list,
  getStats,
  create,
  update,
  remove,
};
