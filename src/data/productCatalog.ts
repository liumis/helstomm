import { PRODUCT_SEEDS } from '../../cms/src/seeds/products';
import type { ProductCatalogItem, ProductGalleryItem } from '../types';

export const PRODUCT_GALLERIES: Record<string, { title: string; photos: ProductGalleryItem[] }> = {
  perdangos: {
    title: 'NUOTRAUKOS',
    photos: [
      {
        caption: 'Filigran perdangos montavimas aikštelėje',
        imageUrl: '/gaminiai/perdangos/01-aikstele.jpg',
      },
      {
        caption: 'Filigran perdangos plokštės gamykloje',
        imageUrl: '/gaminiai/perdangos/02-gamykla.jpg',
      },
      {
        caption: 'Sumontuota Filigran perdanga su lygiu paviršiumi',
        imageUrl: '/gaminiai/perdangos/03-vidus.jpg',
      },
      {
        caption: 'Filigran perdangos erdviniai armatūros karkasai',
        imageUrl: '/gaminiai/perdangos/04-girderiai.jpg',
      },
    ],
  },
};

export function galleryForSlug(slug: string, current?: ProductGalleryItem[], title?: string) {
  const fallback = PRODUCT_GALLERIES[slug];
  const cms = (current || []).filter((item) => item.imageUrl);
  if (cms.length > 0) {
    const seen = new Set(cms.map((item) => item.imageUrl));
    const extra = (fallback?.photos || []).filter((item) => !seen.has(item.imageUrl));
    return {
      galleryTitle: title || fallback?.title || 'NUOTRAUKOS',
      gallery: [...cms, ...extra],
    };
  }
  return {
    galleryTitle: title || fallback?.title || '',
    gallery: fallback?.photos || [],
  };
}

export const FALLBACK_PRODUCTS: ProductCatalogItem[] = PRODUCT_SEEDS.map((product) => ({
  id: product.slug,
  slug: product.slug,
  name: product.name,
  menuTitle: product.menuTitle,
  subtitle: product.subtitle,
  description: product.description,
  image: product.imageUrl,
  menuIconUrl: product.menuIconUrl,
  badge: product.badge,
  pageTitle: product.pageTitle,
  pageIntro: product.pageIntro,
  tilesSectionTitle: product.tilesSectionTitle,
  tilesSelectable: product.tilesSelectable,
  tilesColumns: product.tilesColumns,
  schemaTitle: product.schemaTitle,
  schemaImageUrl: product.schemaImageUrl,
  catalogLabel: product.catalogLabel,
  jointsTitle: product.jointsTitle,
  jointsCtaLabel: product.jointsCtaLabel,
  showInMenu: product.showInMenu,
  showInCarousel: product.showInCarousel,
  sortOrder: product.sortOrder,
  layout: product.layout,
  guidePdfUrl: product.guidePdfUrl,
  detailsCadUrl: product.detailsCadUrl,
  bimModelUrl: product.bimModelUrl,
  advantages: product.advantages,
  specs: product.specs,
  tiles: product.tiles.map((tile) => ({
    title: tile.title,
    imageUrl: tile.imageUrl,
    tileKey: tile.tileKey,
  })),
  joints: product.joints,
  schemaParagraphs: product.schemaParagraphs,
  ...galleryForSlug(product.slug, product.gallery, product.galleryTitle),
}));
