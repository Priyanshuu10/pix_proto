import { v2 as cloudinary } from 'cloudinary';
import env from './env.js';
import logger from './logger.js';

const isConfigured = Boolean(
  env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret
);

if (isConfigured) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
} else if (!env.isTest) {
  logger.warn(
    'Cloudinary credentials are not fully set — image upload endpoints will fail until ' +
      'CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET are configured in .env.'
  );
}

export { isConfigured as isCloudinaryConfigured };
export default cloudinary;
