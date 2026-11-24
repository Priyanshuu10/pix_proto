# Saurene Admin Portal Backend API Requirements

Frontend inspected: React/Vite single-page admin portal with dashboard, product, order, customer, payments, coupons, analytics, shipping, content, and settings modules. No live `fetch`/`axios` integration exists today; all data is local component state, hardcoded arrays, placeholder images, `alert`, `console.log`, or optimistic toast messages.

## Frontend Feature To Endpoint Mapping

| Frontend area | Current UI behavior | Required backend support |
| --- | --- | --- |
| Top bar | Global search, notifications, profile, dark-mode local toggle | `GET /api/v1/search`, `GET /api/v1/notifications`, `PATCH /api/v1/notifications/:id/read`, profile endpoints |
| Dashboard | Revenue/order/customer/pending cards, revenue chart, orders chart, recent orders, low stock, top sellers | Dashboard stats, chart series, dashboard widgets |
| Products | Search/filter/sort/paginate, bulk select, create/edit/delete, draft/publish, images, variants, SEO, stock thresholds | Product CRUD, category listing, image upload, bulk status/delete, inventory adjustments |
| Orders | Summary cards, tabs by status, search/date/payment filters, export, order detail, status changes, invoice, cancel, tracking, internal notes | Order listing/detail, lifecycle updates, invoice generation, tracking updates, customer notifications, notes |
| Customers | Stats, search/status/sort, export, block/unblock, profile tabs, addresses, activity log, admin notes, email action | Customer listing/detail, status update, address CRUD, activity, notes, email trigger |
| Payments | Revenue cards, charts, transaction table, transaction detail, refunds, CSV export | Transaction list/detail, payment analytics, refund action, export |
| Coupons | Stats, tabs, search, copy code, create/edit/delete, draft/publish, restrictions, limits, categories | Coupon CRUD, validation, status transitions, usage analytics |
| Analytics | Date range, metric toggles, charts, report builder, exports | Analytics summary, time series, category/product/customer/order/payment reports, custom reports |
| Shipping | Zones/rates, free-shipping threshold, shipments, tracking modal, partner connect/configure, settings | Shipping zone/rate CRUD, shipment list/detail, tracking sync, partner credentials, fulfillment settings |
| Content/CMS | Banners, promo strip, featured categories, announcements, blog/lookbook, pages, SEO, sitemap, OG image | CMS CRUD for banners/announcements/posts/pages/settings, image upload, reorder, publish/schedule, sitemap |
| Instagram feed | Requested requirement; not present in UI yet | Graph API sync job, media persistence, paginated admin/storefront feed |
| Settings | General settings, store profile placeholder tab, tax config, users/roles matrix, security/password/sessions, integrations, email templates placeholder tab | Settings CRUD, tax rules, admin users/RBAC, password/session management, integrations, email templates |

## Cross-Cutting API Standards

- Base URL: `/api/v1`
- Auth: `Authorization: Bearer <accessToken>` required except login/refresh.
- Pagination query: `page`, `limit`; response uses `{ data, meta: { page, limit, total, totalPages } }`.
- Filtering: use query parameters with stable enum values such as `status=active`.
- Sorting: `sort=createdAt:desc`, `sort=price:asc`.
- Success envelope: `{ "success": true, "data": ... }`.
- Error envelope: `{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [] } }`.

## Endpoint Catalogue

### Authentication Service

| Method | URL | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/login` | Public | Login admin user |
| `POST` | `/api/v1/auth/logout` | Admin | Revoke current refresh token/session |
| `POST` | `/api/v1/auth/refresh-token` | Public cookie/body refresh token | Rotate tokens |
| `GET` | `/api/v1/auth/me` | Admin | Current admin profile/permissions |
| `PATCH` | `/api/v1/auth/me` | Admin | Update own profile |
| `PATCH` | `/api/v1/auth/change-password` | Admin | Change own password |
| `GET` | `/api/v1/auth/sessions` | Admin | List active sessions |
| `DELETE` | `/api/v1/auth/sessions/:sessionId` | Admin | Revoke session |

Login body:
```json
{ "email": "admin@saurene.com", "password": "secret" }
```
Login response:
```json
{ "success": true, "data": { "accessToken": "...", "refreshToken": "...", "user": { "id": "uuid", "name": "Alexander Pierce", "role": "super_admin", "permissions": ["products:write"] } } }
```

### Dashboard Service

| Method | URL | Query | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/dashboard/stats` | `from`, `to` | Revenue, orders, customers, pending orders |
| `GET` | `/api/v1/dashboard/charts/revenue` | `from`, `to`, `interval=day` | Revenue series |
| `GET` | `/api/v1/dashboard/charts/orders` | `from`, `to`, `interval=day` | Order count series |
| `GET` | `/api/v1/dashboard/recent-orders` | `limit` | Recent order rows |
| `GET` | `/api/v1/dashboard/low-stock` | `limit`, `threshold` | Low stock products |
| `GET` | `/api/v1/dashboard/top-products` | `from`, `to`, `limit` | Top-selling products |

### Product Management Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/products` | `search`, `categoryId`, `status`, `stockState`, `sort`, `page`, `limit` | Product listing |
| `GET` | `/api/v1/products/:productId` | - | Product details |
| `POST` | `/api/v1/products` | Product body | Create product |
| `PUT` | `/api/v1/products/:productId` | Product body | Replace/update product |
| `PATCH` | `/api/v1/products/:productId/status` | `{ "status": "active" }` | Draft/publish/archive |
| `DELETE` | `/api/v1/products/:productId` | - | Soft delete product |
| `POST` | `/api/v1/products/bulk` | `{ "ids": [], "action": "mark_active|mark_draft|delete" }` | Bulk actions |
| `POST` | `/api/v1/products/:productId/images` | multipart | Upload product images |
| `PUT` | `/api/v1/products/:productId/images/reorder` | `{ "imageIds": [] }` | Reorder images |
| `PATCH` | `/api/v1/products/:productId/inventory` | `{ "stock": 24, "lowStockThreshold": 10 }` | Stock update |
| `GET` | `/api/v1/categories` | `type=product` | Category options |
| `POST` | `/api/v1/categories` | Category body | Create category |

Product body:
```json
{
  "name": "Silk Slip Dress",
  "description": "Long-form description",
  "categoryId": "uuid",
  "subCategory": "Evening Wear",
  "tags": ["silk", "dress"],
  "status": "active",
  "pricing": { "originalPrice": 8900, "discountedPrice": 7200, "taxRate": 18, "gstIncluded": true },
  "inventory": { "sku": "SAU-1002", "stock": 8, "lowStockThreshold": 10 },
  "variants": { "sizes": ["M", "L"], "colors": [{ "name": "Midnight Black", "hex": "#000000" }] },
  "shipping": { "weightGrams": 500, "lengthCm": 30, "widthCm": 20, "heightCm": 10, "isFragile": false },
  "seo": { "metaTitle": "", "metaDescription": "", "slug": "silk-slip-dress" }
}
```

### Order Management Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/orders` | `search`, `status`, `paymentMethod`, `paymentStatus`, `from`, `to`, `sort`, `page`, `limit` | Order listing |
| `GET` | `/api/v1/orders/stats` | `from`, `to` | Summary cards |
| `GET` | `/api/v1/orders/:orderId` | - | Full order detail |
| `PATCH` | `/api/v1/orders/:orderId/status` | `{ "status": "processing", "note": "..." }` | Lifecycle update |
| `POST` | `/api/v1/orders/bulk/status` | `{ "ids": [], "status": "shipped" }` | Bulk status |
| `POST` | `/api/v1/orders/:orderId/cancel` | `{ "reason": "...", "restock": true }` | Cancel order |
| `POST` | `/api/v1/orders/:orderId/refund` | `{ "amount": 1000, "reason": "..." }` | Order-level refund |
| `PUT` | `/api/v1/orders/:orderId/tracking` | `{ "partnerId": "uuid", "trackingId": "TRK..." }` | Save tracking |
| `POST` | `/api/v1/orders/:orderId/send-tracking` | `{ "channels": ["sms", "email"] }` | Notify customer |
| `POST` | `/api/v1/orders/:orderId/notes` | `{ "text": "..." }` | Add internal note |
| `GET` | `/api/v1/orders/:orderId/invoice` | `format=pdf|json` | Generate/fetch invoice |
| `GET` | `/api/v1/orders/export` | filters | CSV export |

### Customer Management Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/customers` | `search`, `status`, `sort`, `page`, `limit` | Customer listing |
| `GET` | `/api/v1/customers/stats` | `from`, `to` | Stats cards |
| `GET` | `/api/v1/customers/:customerId` | - | Profile overview |
| `PATCH` | `/api/v1/customers/:customerId/status` | `{ "status": "active|blocked", "reason": "..." }` | Block/unblock |
| `GET` | `/api/v1/customers/:customerId/orders` | `status`, `month`, `page`, `limit` | Order history |
| `GET` | `/api/v1/customers/:customerId/addresses` | - | Addresses |
| `POST` | `/api/v1/customers/:customerId/addresses` | Address body | Add address |
| `PUT` | `/api/v1/customers/:customerId/addresses/:addressId` | Address body | Update address |
| `DELETE` | `/api/v1/customers/:customerId/addresses/:addressId` | - | Delete address |
| `GET` | `/api/v1/customers/:customerId/activity` | `page`, `limit` | Activity log |
| `GET` | `/api/v1/customers/:customerId/notes` | `page`, `limit` | Admin notes |
| `POST` | `/api/v1/customers/:customerId/notes` | `{ "text": "..." }` | Add note |
| `POST` | `/api/v1/customers/:customerId/send-email` | `{ "subject": "...", "body": "..." }` | Send message |
| `GET` | `/api/v1/customers/export` | filters | CSV export |

### Payments & Transactions Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/payments/summary` | `from`, `to` | Revenue/success/failed/refund/pending cards |
| `GET` | `/api/v1/payments/charts/revenue` | `from`, `to` | Revenue trend |
| `GET` | `/api/v1/payments/charts/methods` | `from`, `to` | Payment method share |
| `GET` | `/api/v1/payments/charts/volume` | `from`, `to`, `interval=day` | Daily volume |
| `GET` | `/api/v1/payments/transactions` | `search`, `method`, `status`, `gateway`, `from`, `to`, `page`, `limit` | Transaction audit |
| `GET` | `/api/v1/payments/transactions/:transactionId` | - | Transaction detail/lifecycle |
| `POST` | `/api/v1/payments/transactions/:transactionId/refund` | `{ "amount": 6200, "reason": "...", "internalNote": "..." }` | Full/partial refund |
| `GET` | `/api/v1/payments/export` | filters | CSV export |

### Coupon Management Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/coupons` | `search`, `status`, `page`, `limit` | Coupon listing |
| `GET` | `/api/v1/coupons/stats` | `from`, `to` | Coupon stats |
| `GET` | `/api/v1/coupons/:couponId` | - | Coupon detail |
| `POST` | `/api/v1/coupons` | Coupon body | Create coupon |
| `PUT` | `/api/v1/coupons/:couponId` | Coupon body | Update coupon |
| `PATCH` | `/api/v1/coupons/:couponId/status` | `{ "status": "active|disabled|draft" }` | Enable/disable |
| `DELETE` | `/api/v1/coupons/:couponId` | - | Delete coupon |
| `POST` | `/api/v1/coupons/validate` | Cart context | Validate at checkout/frontends |

Coupon body includes `code`, `name`, `description`, `type=percentage|flat_amount|free_shipping|buy_x_get_y`, `value`, `maxDiscount`, `minOrder`, `minItems`, `categories`, `excludeSale`, `firstTimeOnly`, `totalLimit`, `customerLimit`, `startDate`, `endDate`, `isActive`, `buyX`, `getY`.

### Analytics & Reports Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/analytics/summary` | `from`, `to` | Six key metric cards |
| `GET` | `/api/v1/analytics/performance` | `metric=revenue|orders|customers`, `from`, `to`, `interval` | Toggle chart |
| `GET` | `/api/v1/analytics/categories` | `from`, `to` | Category performance |
| `GET` | `/api/v1/analytics/products/top-selling` | `from`, `to`, `limit` | Product ranking |
| `GET` | `/api/v1/analytics/customers/retention` | `from`, `to` | New vs returning |
| `GET` | `/api/v1/analytics/geography/cities` | `from`, `to`, `limit` | Top cities |
| `GET` | `/api/v1/analytics/orders/hourly` | `from`, `to` | Hourly order volume |
| `GET` | `/api/v1/analytics/orders/status` | `from`, `to` | Orders by status |
| `GET` | `/api/v1/analytics/payments` | `from`, `to` | Prepaid/COD, failure rate, fulfillment time |
| `POST` | `/api/v1/reports/custom` | `{ "metrics": [], "dimension": "day", "from": "...", "to": "..." }` | Build custom report |
| `GET` | `/api/v1/reports/:reportId/export` | `format=csv|xlsx|pdf` | Export report |

### Shipping Management Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/shipping/stats` | `from`, `to` | Shipment summary |
| `GET` | `/api/v1/shipping/zones` | - | Zones and rates |
| `POST` | `/api/v1/shipping/zones` | Zone body | Add zone |
| `PUT` | `/api/v1/shipping/zones/:zoneId` | Zone body | Update zone |
| `DELETE` | `/api/v1/shipping/zones/:zoneId` | - | Delete zone |
| `POST` | `/api/v1/shipping/zones/:zoneId/rates` | Rate body | Add rate |
| `PUT` | `/api/v1/shipping/zones/:zoneId/rates/:rateId` | Rate body | Update rate |
| `DELETE` | `/api/v1/shipping/zones/:zoneId/rates/:rateId` | - | Delete rate |
| `GET` | `/api/v1/shipping/shipments` | `search`, `partnerId`, `status`, `page`, `limit` | Shipment list |
| `GET` | `/api/v1/shipping/shipments/:shipmentId` | - | Shipment detail |
| `GET` | `/api/v1/shipping/shipments/:shipmentId/tracking` | - | Tracking timeline |
| `POST` | `/api/v1/shipping/shipments/:shipmentId/sync` | - | Refresh carrier tracking |
| `POST` | `/api/v1/shipping/shipments/:shipmentId/notify` | `{ "channels": ["sms", "email"] }` | Notify customer |
| `GET` | `/api/v1/shipping/partners` | - | Delivery partner cards |
| `PUT` | `/api/v1/shipping/partners/:partnerId/connect` | Credentials body | Save encrypted credentials |
| `POST` | `/api/v1/shipping/partners/:partnerId/disconnect` | - | Disable partner |
| `GET` | `/api/v1/shipping/rate-comparison` | `origin`, `destination`, `weight` | Carrier rate table |
| `GET` | `/api/v1/shipping/settings` | - | Fulfillment settings |
| `PUT` | `/api/v1/shipping/settings` | Settings body | Update settings |

### CMS / Content Service

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/content/banners` | `status` | Hero banners |
| `POST` | `/api/v1/content/banners` | multipart/body | Create banner |
| `PUT` | `/api/v1/content/banners/:bannerId` | Banner body | Update banner |
| `DELETE` | `/api/v1/content/banners/:bannerId` | - | Delete banner |
| `PUT` | `/api/v1/content/banners/reorder` | `{ "ids": [] }` | Drag reorder |
| `GET` | `/api/v1/content/homepage` | - | Promo strip and featured category slots |
| `PUT` | `/api/v1/content/homepage/promo-strip` | Promo body | Update top message |
| `PUT` | `/api/v1/content/homepage/featured-categories` | `{ "categoryIds": [] }` | Update homepage categories |
| `GET` | `/api/v1/content/announcements` | `status`, `page`, `limit` | Announcements |
| `POST` | `/api/v1/content/announcements` | Announcement body | Create |
| `PUT` | `/api/v1/content/announcements/:announcementId` | Announcement body | Update |
| `DELETE` | `/api/v1/content/announcements/:announcementId` | - | Delete |
| `GET` | `/api/v1/content/blog-posts` | `search`, `status`, `category`, `page`, `limit` | Blog/lookbook list |
| `POST` | `/api/v1/content/blog-posts` | Blog body | Create post |
| `PUT` | `/api/v1/content/blog-posts/:postId` | Blog body | Update |
| `PATCH` | `/api/v1/content/blog-posts/:postId/status` | `{ "status": "draft|published|scheduled" }` | Publish/schedule |
| `DELETE` | `/api/v1/content/blog-posts/:postId` | - | Delete |
| `GET` | `/api/v1/content/pages` | - | Static pages |
| `GET` | `/api/v1/content/pages/:slug` | - | Page detail |
| `PUT` | `/api/v1/content/pages/:slug` | Page body | Update static page |
| `GET` | `/api/v1/content/seo` | - | Global SEO/tracking/robots/OG |
| `PUT` | `/api/v1/content/seo` | SEO body | Save SEO config |
| `POST` | `/api/v1/content/sitemap/regenerate` | - | Regenerate sitemap |

### Instagram Feed Integration

| Method | URL | Query/Body | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/integrations/instagram/status` | - | Connection/sync status |
| `PUT` | `/api/v1/integrations/instagram/connect` | `{ "accessToken": "...", "businessAccountId": "..." }` | Save encrypted token |
| `POST` | `/api/v1/integrations/instagram/disconnect` | - | Disconnect |
| `POST` | `/api/v1/integrations/instagram/sync` | `{ "limit": 25 }` | Pull latest Graph API media |
| `GET` | `/api/v1/instagram/media` | `page`, `limit`, `mediaType`, `publishedOnly` | Paginated stored media |
| `PATCH` | `/api/v1/instagram/media/:mediaId` | `{ "isPublished": true, "sortOrder": 1 }` | Curate feed |

Implementation notes:
- Sync from Instagram Graph API fields: `id`, `caption`, `media_type`, `media_url`, `permalink`, `thumbnail_url`, `timestamp`.
- Store metadata and optionally mirror media assets to configured object storage/CDN.
- Run scheduled sync via cron/queue, e.g. every 2-6 hours, with manual sync endpoint for admins.

### Settings, Users, Roles, Integrations

| Method | URL | Purpose |
| --- | --- | --- |
| `GET` `/api/v1/settings/general` | Fetch store name/tagline/email/phone/address/currency/timezone/logo/maintenance |
| `PUT` `/api/v1/settings/general` | Update general settings |
| `GET` `/api/v1/settings/tax` | Fetch GST config and category tax rules |
| `PUT` `/api/v1/settings/tax` | Update GST flags and GSTIN |
| `POST` `/api/v1/settings/tax/rules` | Add category tax rule |
| `PUT` `/api/v1/settings/tax/rules/:ruleId` | Update tax rule |
| `DELETE` `/api/v1/settings/tax/rules/:ruleId` | Delete tax rule |
| `GET` `/api/v1/users` | List admin users |
| `POST` `/api/v1/users` | Create/invite admin user |
| `PUT` `/api/v1/users/:userId` | Update admin user |
| `DELETE` `/api/v1/users/:userId` | Deactivate admin user |
| `PATCH` `/api/v1/users/:userId/role` | Assign role |
| `GET` `/api/v1/roles` | List roles and permissions |
| `POST` `/api/v1/roles` | Create role |
| `PUT` `/api/v1/roles/:roleId` | Update permission matrix |
| `GET` `/api/v1/integrations` | List integration cards |
| `PUT` `/api/v1/integrations/:integrationKey` | Save encrypted credentials/config |
| `POST` `/api/v1/integrations/:integrationKey/disconnect` | Disconnect integration |
| `GET` `/api/v1/email-templates` | List templates |
| `PUT` `/api/v1/email-templates/:templateKey` | Update template |

## Standard Error Responses

```json
{ "success": false, "error": { "code": "UNAUTHORIZED", "message": "Authentication required" } }
```
```json
{ "success": false, "error": { "code": "FORBIDDEN", "message": "Insufficient permissions" } }
```
```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Invalid request body", "details": [{ "field": "email", "message": "Invalid email" }] } }
```
```json
{ "success": false, "error": { "code": "NOT_FOUND", "message": "Resource not found" } }
```

## Missing Frontend Requirements / Inconsistencies

- No authentication screen exists, but the backend requires login/logout/token/profile flows.
- Store Profile, Notifications, Email Templates settings menu items do not render content yet.
- Instagram feed UI is not present, but backend support is included because it is explicitly required.
- All frontend data is mock/local; no existing API client abstraction exists.
- `src/components/CustomerProfile.jsx` references `UserCheck` without importing it.
- Several visible rupee/symbol strings appear mojibaked in command output (`â‚¹`), suggesting encoding cleanup may be needed.
- Global search and notifications are visual only; backend semantics need product/order/customer/content search categories.