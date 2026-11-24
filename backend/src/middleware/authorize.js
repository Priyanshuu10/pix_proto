import ApiError from '../utils/ApiError.js';
import { ERROR_CODES } from '../constants/errorCodes.js';

/**
 * Usage: router.get('/', authenticate, authorize(PERMISSIONS.PRODUCTS_READ), controller)
 * Pass multiple permissions to require ALL of them; use { any: true }
 * as the last argument to require ANY of them instead.
 */
function authorize(...permissions) {
  let requireAny = false;
  let required = permissions;

  const last = permissions[permissions.length - 1];
  if (last && typeof last === 'object' && last.any) {
    requireAny = true;
    required = permissions.slice(0, -1);
  }

  return (req, res, next) => {
    if (!req.admin) {
      return next(ApiError.unauthorized('Authentication required', ERROR_CODES.UNAUTHORIZED));
    }

    const granted = req.admin.role?.permissions || [];
    const hasAccess = requireAny
      ? required.some((p) => granted.includes(p))
      : required.every((p) => granted.includes(p));

    if (!hasAccess) {
      return next(ApiError.forbidden('You do not have permission to perform this action', ERROR_CODES.FORBIDDEN));
    }

    return next();
  };
}

export default authorize;
