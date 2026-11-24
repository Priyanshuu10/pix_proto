/**
 * Seeds the default system roles and, if no admin exists yet, the
 * initial super admin account from INITIAL_ADMIN_* env vars.
 * Safe to run multiple times — every step is idempotent.
 *
 * Usage: npm run seed
 */
import '../config/env.js';
import logger from '../config/logger.js';
import { connectDB, disconnectDB } from '../config/db.js';
import Role from '../models/Role.js';
import Admin from '../models/Admin.js';
import Category from '../models/Category.js';
import { DEFAULT_ROLES } from '../constants/permissions.js';

// Mirrors the category options hardcoded in the existing frontend's
// ProductForm/ProductList components so Phase 3 has real categories to
// select from without requiring a manual setup step.
const DEFAULT_PRODUCT_CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Kurtas', 'Co-ords', 'Accessories'];

async function seedCategories() {
  for (const [index, name] of DEFAULT_PRODUCT_CATEGORIES.entries()) {
    await Category.findOneAndUpdate(
      { name, type: 'product' },
      { $setOnInsert: { name, type: 'product', isActive: true, sortOrder: index } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    logger.info(`Category ready: ${name}`);
  }
}

async function seedRoles() {
  const roleIds = {};
  for (const roleDef of DEFAULT_ROLES) {
    const role = await Role.findOneAndUpdate(
      { name: roleDef.name },
      { $setOnInsert: roleDef },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    roleIds[roleDef.name] = role._id;
    logger.info(`Role ready: ${roleDef.name}`);
  }
  return roleIds;
}

async function seedSuperAdmin(superAdminRoleId) {
  const existingCount = await Admin.countDocuments();
  if (existingCount > 0) {
    logger.info(`${existingCount} admin(s) already exist — skipping initial super admin creation`);
    return;
  }

  const { name, email, password } = {
    name: process.env.INITIAL_ADMIN_NAME,
    email: process.env.INITIAL_ADMIN_EMAIL,
    password: process.env.INITIAL_ADMIN_PASSWORD,
  };

  if (!name || !email || !password) {
    logger.warn(
      'No admins exist and INITIAL_ADMIN_NAME/EMAIL/PASSWORD are not fully set — skipping seed. ' +
        'Set them in .env and re-run `npm run seed`.'
    );
    return;
  }

  const passwordHash = await Admin.hashPassword(password);
  const admin = await Admin.create({
    name,
    email,
    passwordHash,
    role: superAdminRoleId,
    isActive: true,
  });
  logger.info(`Initial super admin created: ${admin.email} — CHANGE THIS PASSWORD after first login.`);
}

async function run() {
  await connectDB();
  const roleIds = await seedRoles();
  await seedSuperAdmin(roleIds['Super Admin']);
  await seedCategories();
  await disconnectDB();
  logger.info('Seed complete.');
  process.exit(0);
}

run().catch((err) => {
  logger.error(`Seed failed: ${err.message}`);
  process.exit(1);
});
