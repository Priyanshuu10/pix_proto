import { HTTP_STATUS } from '../constants/httpStatus.js';

/**
 * Sends a standard success envelope: { success: true, data, meta? }
 */
export function sendSuccess(res, { statusCode = HTTP_STATUS.OK, data = null, meta = undefined } = {}) {
  const body = { success: true, data };
  if (meta !== undefined) body.meta = meta;
  return res.status(statusCode).json(body);
}

export default sendSuccess;
