export const RECIPE_COVER_ACCEPT = '.jpg,.jpeg,.png,.webp,.heic,.avif,.tiff,.svg';

const COVER_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/avif',
  'image/tiff', 'image/svg+xml', 'image/heic', 'image/heif',
]);
const COVER_EXTENSIONS = new Set(RECIPE_COVER_ACCEPT.split(','));
const COVER_MAX_BYTES = 10 * 1024 * 1024;

export function recipeCoverError(file) {
  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  if (!COVER_TYPES.has(file.type) || !COVER_EXTENSIONS.has(extension)) {
    return 'Please upload a valid image: JPG, PNG, WEBP, HEIC, AVIF, TIFF, or SVG';
  }
  if (file.size > COVER_MAX_BYTES) return 'Image must be smaller than 10MB';
}
