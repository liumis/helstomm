export const CMS_URL = (
  (import.meta.env.VITE_STRAPI_URL as string | undefined) || ''
).replace(/\/$/, '');

export function cmsPath(path: string) {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${CMS_URL}${suffix}`;
}

export function exposeCmsUrl() {
  window.__HELSTOMM_API__ = CMS_URL;
}

declare global {
  interface Window {
    __HELSTOMM_API__?: string;
  }
}
