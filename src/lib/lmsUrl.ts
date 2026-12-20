import { sanitizeSafeHref } from '@/lib/security';

export const LMS_PORTAL_URL = sanitizeSafeHref(
  import.meta.env.VITE_LMS_PORTAL_URL,
  'http://localhost:5175',
);

/**
 * Builds an external URL to the dedicated MERP LMS Platform repository.
 */
export function getLmsUrl(path = ''): string {
  const base = LMS_PORTAL_URL.replace(/\/+$/, '');
  if (!path) return base;
  return sanitizeSafeHref(`${base}${path.startsWith('/') ? path : `/${path}`}`, base);
}
