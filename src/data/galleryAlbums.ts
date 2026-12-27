import { GALLERY_ALBUM_SEEDS } from '../../cms/src/seeds/galleries';

export const GALLERY_FILTERS = [
  { slug: 'visi', label: 'Visi projektai' },
  { slug: 'gyvenamieji', label: 'Gyvenamieji namai' },
  { slug: 'industriniai', label: 'Industriniai pastatai' },
  { slug: 'komerciniai', label: 'Komerciniai pastatai' },
  { slug: 'viesieji', label: 'Viešieji pastatai' },
  { slug: 'individualūs', label: 'Individuali statyba' },
  { slug: 'inzineriniai', label: 'Inžineriniai statiniai' },
  { slug: 'interjeras', label: 'Interjeras' },
] as const;

export const GALLERY_ALBUMS = GALLERY_ALBUM_SEEDS;

export function albumMatchesCategory(album: (typeof GALLERY_ALBUMS)[number], category: string) {
  if (category === 'visi') return true;
  if (album.id === 'komerciniai-viesieji') {
    return category === 'komerciniai' || category === 'viesieji';
  }
  return album.category === category;
}
