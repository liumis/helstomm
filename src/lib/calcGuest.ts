export const CALC_GUEST_PARAM = 'hgk';
export const CALC_GUEST_TOKEN = 'vidinis';
const SESSION_KEY = 'helstomm-calc-guest';

function rememberGuest() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    /* ignore */
  }
}

export function isGuestPath(pathname?: string) {
  const parts = (pathname || window.location.pathname)
    .split('/')
    .filter(Boolean);
  return parts[0] === 'skaiciuokles' && parts[1] === CALC_GUEST_TOKEN;
}

export function publicCalcPath(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'skaiciuokles' && parts[1] === CALC_GUEST_TOKEN) {
    parts.splice(1, 1);
  }
  return `/${parts.join('/')}`.replace(/\/$/, '') || '/skaiciuokles';
}

export function toGuestPath(pathname: string) {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (!clean.startsWith('/skaiciuokles')) return pathname;
  const parts = clean.split('/').filter(Boolean);
  if (parts[1] === CALC_GUEST_TOKEN) return `/${parts.join('/')}`;
  parts.splice(1, 0, CALC_GUEST_TOKEN);
  return `/${parts.join('/')}`;
}

export function isCalcGuestAccess(search?: string) {
  try {
    if (isGuestPath()) {
      rememberGuest();
      return true;
    }
    const params = new URLSearchParams(
      search ?? window.location.search ?? '',
    );
    if (params.get(CALC_GUEST_PARAM) === CALC_GUEST_TOKEN) {
      rememberGuest();
      return true;
    }
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function withCalcGuestParam(path: string) {
  const url = new URL(path, window.location.origin);
  url.searchParams.delete(CALC_GUEST_PARAM);
  if (!isCalcGuestAccess()) {
    return `${url.pathname}${url.search}${url.hash}`;
  }
  if (url.pathname.startsWith('/skaiciuokles')) {
    url.pathname = toGuestPath(url.pathname);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export function prettyGuestLocation() {
  const url = new URL(window.location.href);
  const hadQuery = url.searchParams.get(CALC_GUEST_PARAM) === CALC_GUEST_TOKEN;
  if (hadQuery) {
    url.searchParams.delete(CALC_GUEST_PARAM);
    rememberGuest();
  }
  if (hadQuery || isGuestPath(url.pathname) || isCalcGuestAccess()) {
    if (url.pathname.startsWith('/skaiciuokles')) {
      url.pathname = toGuestPath(url.pathname);
    }
  }
  return `${url.pathname}${url.search}${url.hash}`;
}
