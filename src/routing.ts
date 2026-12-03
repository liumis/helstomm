import { useEffect, useState } from 'react';
import {
  CALC_GUEST_TOKEN,
  prettyGuestLocation,
  withCalcGuestParam,
} from './lib/calcGuest';
import type { PageView } from './types';

export const CORE_VIEWS: PageView[] = [
  'home',
  'mokymai',
  'dokumentai',
  'skaiciuokles',
  'tinklarastis',
  'igyyvendinti-projektai',
  'gamyba',
  'privatumas',
];

const VIEW_PATHS: Partial<Record<PageView, string>> = {
  home: '/',
  mokymai: '/mokymai',
  dokumentai: '/dokumentai',
  skaiciuokles: '/skaiciuokles',
  tinklarastis: '/tinklarastis',
  'igyyvendinti-projektai': '/projektai',
  gamyba: '/gamyba',
  privatumas: '/privatumas',
};

const PATH_ALIASES: Record<string, PageView> = {
  '/': 'home',
  '/mokymai': 'mokymai',
  '/dokumentai': 'dokumentai',
  '/dokumentai-ir-mazgai': 'dokumentai',
  '/skaiciuokles': 'skaiciuokles',
  '/tinklarastis': 'tinklarastis',
  '/projektai': 'igyyvendinti-projektai',
  '/igyyvendinti-projektai': 'igyyvendinti-projektai',
  '/gamyba': 'gamyba',
  '/privatumas': 'privatumas',
  '/akademija': 'mokymai',
  '/moduliniai': 'moduliniai-statiniai',
  '/moduliniai-statiniai': 'moduliniai-statiniai',
};

export type AppRoute = {
  view: PageView;
  articleSlug?: string;
  calculatorSlug?: string;
  documentSlug?: string;
  path: string;
};

export function pathForView(view: PageView, articleSlug?: string) {
  if (view === 'tinklarastis' && articleSlug) {
    return `/tinklarastis/${articleSlug}`;
  }
  if (view === 'dokumentai' && articleSlug) {
    return `/dokumentai/${articleSlug}`;
  }
  return VIEW_PATHS[view] || `/${view}`;
}

export function parseAppPath(pathname: string): AppRoute {
  const path = pathname.replace(/\/$/, '') || '/';
  const parts = path.split('/').filter(Boolean);

  if (parts[0] === 'tinklarastis' && parts[1]) {
    return { view: 'tinklarastis', articleSlug: parts[1], path };
  }

  if (parts[0] === 'skaiciuokles') {
    const rest =
      parts[1] === CALC_GUEST_TOKEN ? parts.slice(2) : parts.slice(1);
    if (rest.length) {
      return {
        view: 'skaiciuokles',
        calculatorSlug: rest.join('/'),
        path: `/skaiciuokles/${rest.join('/')}`,
      };
    }
    return { view: 'skaiciuokles', path: '/skaiciuokles' };
  }

  if ((parts[0] === 'dokumentai' || parts[0] === 'dokumentai-ir-mazgai') && parts[1]) {
    return { view: 'dokumentai', documentSlug: parts[1], path };
  }

  const aliased = PATH_ALIASES[path];
  if (aliased) {
    return { view: aliased, path };
  }

  if (parts.length === 1) {
    return { view: parts[0] as PageView, path };
  }

  return { view: 'home', path: '/' };
}

function locationKey() {
  return `${window.location.pathname}${window.location.search}`;
}

export function useAppRoute() {
  const [location, setLocation] = useState(() => locationKey());

  useEffect(() => {
    const pretty = prettyGuestLocation();
    if (pretty !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState({}, '', pretty);
      setLocation(`${window.location.pathname}${window.location.search}`);
    }
    const onPopState = () => setLocation(locationKey());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    const url = new URL(withCalcGuestParam(to), window.location.origin);
    const next = `${url.pathname}${url.search}`;
    if (next === locationKey()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', next);
    setLocation(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const rawPath = location.split('?')[0] || '/';
  const route = parseAppPath(rawPath);
  return { path: route.path, route, navigate };
}
