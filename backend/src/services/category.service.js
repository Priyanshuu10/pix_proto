import categoryRepository from '../repositories/category.repository.js';
import productRepository from '../repositories/product.repository.js';
import ApiError from '../utils/ApiError.js';

async function list({ type = 'product', activeOnly = false } = {}) {
  return categoryRepository.findAll({ type, activeOnly });
}

async function getById(id) {
  const category = await categoryRepository.findById(id);
  if (!category) throw ApiError.notFound('Category not found');
  return category;
}

async function create(data) {
  const existing = await categoryRepository.findByName(data.name, data.type || 'product');
  if (existing) {
    throw ApiError.conflict(`A category named "${data.name}" already exists`);
  }
  return categoryRepository.create({
    name: data.name,
    type: data.type || 'product',
    description: data.description || '',
    isActive: data.isActive ?? true,
    sortOrder: data.sortOrder ?? 0,
  });
}

async function update(id, data) {
  const category = await getById(id);
  if (data.name && data.name.toLowerCase() !== category.name.toLowerCase()) {
    const existing = await categoryRepository.findByName(data.name, category.type);
    if (existing) throw ApiError.conflict(`A category named "${data.name}" already exists`);
  }
  return categoryRepository.updateById(id, {
    name: data.name ?? category.name,
    description: data.description ?? category.description,
    isActive: data.isActive ?? category.isActive,
    sortOrder: data.sortOrder ?? category.sortOrder,
  });
}

async function remove(id) {
  await getById(id);
  const productCount = await productRepository.countByCategory(id);
  if (productCount > 0) {
    throw ApiError.conflict(
      `This category is still assigned to ${productCount} product(s) and cannot be deleted`
    );
  }
  await categoryRepository.deleteById(id);
}

export default { list, getById, create, update, remove };
