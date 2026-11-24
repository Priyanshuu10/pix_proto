import multer from 'multer';
import ApiError from '../utils/ApiError.js';
import { ERROR_CODES } from '../constants/errorCodes.js';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB per image
const MAX_FILES_PER_UPLOAD = 6;

const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return cb(
      ApiError.badRequest(
        `Unsupported image type '${file.mimetype}'. Allowed: JPEG, PNG, WEBP, AVIF.`,
        [],
        ERROR_CODES.BAD_REQUEST
      )
    );
  }
  return cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE_BYTES, files: MAX_FILES_PER_UPLOAD },
});

export const uploadProductImages = upload.array('images', MAX_FILES_PER_UPLOAD);
export default upload;
