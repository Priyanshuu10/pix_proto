/**
 * Every permission string available to a Role. Scoped ahead of time to
 * cover all planned modules so later phases don't need to touch the
 * Role schema again.
 */
export const PERMISSIONS = Object.freeze({
  // Admins / Roles (Phase 2 / 12)
  ADMINS_MANAGE: 'admins:manage',
  ROLES_MANAGE: 'roles:manage',
  SESSIONS_MANAGE: 'sessions:manage',

  // Products / Categories (Phase 3)
  PRODUCTS_READ: 'products:read',
  PRODUCTS_WRITE: 'products:write',
  CATEGORIES_READ: 'categories:read',
  CATEGORIES_WRITE: 'categories:write',

  // Dashboard (Phase 4)
  DASHBOARD_READ: 'dashboard:read',

  // Orders (Phase 5)
  ORDERS_READ: 'orders:read',
  ORDERS_WRITE: 'orders:write',

  // Customers (Phase 6)
  CUSTOMERS_READ: 'customers:read',
  CUSTOMERS_WRITE: 'customers:write',

  // Payments (Phase 7)
  PAYMENTS_READ: 'payments:read',
  PAYMENTS_WRITE: 'payments:write',

  // Coupons (Phase 8)
  COUPONS_READ: 'coupons:read',
  COUPONS_WRITE: 'coupons:write',

  // Shipping (Phase 9)
  SHIPPING_READ: 'shipping:read',
  SHIPPING_WRITE: 'shipping:write',

  // CMS (Phase 10)
  CMS_READ: 'cms:read',
  CMS_WRITE: 'cms:write',

  // Analytics (Phase 11)
  ANALYTICS_READ: 'analytics:read',

  // Settings (Phase 12)
  SETTINGS_READ: 'settings:read',
  SETTINGS_WRITE: 'settings:write',

  // Instagram (Phase 13)
  INSTAGRAM_MANAGE: 'instagram:manage',

  // Notifications (Phase 14)
  NOTIFICATIONS_READ: 'notifications:read',
  NOTIFICATIONS_WRITE: 'notifications:write',
});

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);

/**
 * Default roles seeded on first boot. "isSystem" roles cannot be
 * deleted or have their permission set edited via the API — only
 * assigned to admins — to guarantee at least one super-admin path
 * always exists.
 */
export const DEFAULT_ROLES = [
  {
    name: 'Super Admin',
    description: 'Full, unrestricted access to every module.',
    permissions: ALL_PERMISSIONS,
    isSystem: true,
  },
  {
    name: 'Store Manager',
    description: 'Day-to-day store operations: products, orders, customers, coupons, shipping.',
    permissions: [
      PERMISSIONS.DASHBOARD_READ,
      PERMISSIONS.PRODUCTS_READ,
      PERMISSIONS.PRODUCTS_WRITE,
      PERMISSIONS.CATEGORIES_READ,
      PERMISSIONS.CATEGORIES_WRITE,
      PERMISSIONS.ORDERS_READ,
      PERMISSIONS.ORDERS_WRITE,
      PERMISSIONS.CUSTOMERS_READ,
      PERMISSIONS.CUSTOMERS_WRITE,
      PERMISSIONS.COUPONS_READ,
      PERMISSIONS.COUPONS_WRITE,
      PERMISSIONS.SHIPPING_READ,
      PERMISSIONS.SHIPPING_WRITE,
      PERMISSIONS.PAYMENTS_READ,
      PERMISSIONS.ANALYTICS_READ,
      PERMISSIONS.NOTIFICATIONS_READ,
    ],
    isSystem: true,
  },
  {
    name: 'Support',
    description: 'Read-only access plus the ability to manage customer notes and order status.',
    permissions: [
      PERMISSIONS.DASHBOARD_READ,
      PERMISSIONS.PRODUCTS_READ,
      PERMISSIONS.ORDERS_READ,
      PERMISSIONS.ORDERS_WRITE,
      PERMISSIONS.CUSTOMERS_READ,
      PERMISSIONS.CUSTOMERS_WRITE,
      PERMISSIONS.NOTIFICATIONS_READ,
    ],
    isSystem: true,
  },
];

export default PERMISSIONS;
