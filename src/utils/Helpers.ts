import { AppConfig } from './AppConfig';

/**
 * Absolute origin for the site, used for the sitemap, robots file, canonical
 * URLs and Open Graph images. Falls back to the production domain so a build
 * without NEXT_PUBLIC_APP_URL never emits localhost URLs.
 */
export const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, '');
  }
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000';
  }
  return AppConfig.productionUrl;
};

export const getAbsoluteUrl = (path: string) => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${getBaseUrl()}${cleanPath}`;
};

/** Prefixes a public asset path with the configured base path, if any. */
export const getAssetPath = (path: string) => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (basePath && path.startsWith(basePath)) {
    return path;
  }
  if (basePath && path.startsWith('/')) {
    return `${basePath}${path}`;
  }
  return path;
};
