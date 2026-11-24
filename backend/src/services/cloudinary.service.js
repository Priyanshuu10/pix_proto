import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';
import ApiError from '../utils/ApiError.js';

const FOLDER = 'saurene/products';

/**
 * Streams a single in-memory file buffer (from multer memoryStorage) up
 * to Cloudinary. Wrapped in a Promise because the Cloudinary SDK's
 * upload_stream uses a Node stream callback, not a Promise, natively.
 */
function uploadBuffer(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: FOLDER, resource_type: 'image', ...options },
      (error, result) => {
        if (error) return reject(error);
        return resolve(result);
      }
    );
    stream.end(buffer);
  });
}

async function uploadProductImages(files = []) {
  if (!isCloudinaryConfigured) {
    throw ApiError.internal(
      'Image upload is not configured on this server. Set CLOUDINARY_CLOUD_NAME, ' +
        'CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
    );
  }
  const uploads = await Promise.all(files.map((file) => uploadBuffer(file.buffer)));
  return uploads.map((result) => ({
    url: result.secure_url,
    publicId: result.public_id,
  }));
}

async function destroyImage(publicId) {
  if (!isCloudinaryConfigured || !publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch {
    // Best-effort cleanup — an orphaned remote asset should never block
    // the API response or fail the surrounding DB operation.
  }
}

export default { uploadProductImages, destroyImage };
