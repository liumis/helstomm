import { PRODUCT_GALLERY_SEEDS } from '../../cms/src/seeds/galleries';
import { PRODUCT_SEEDS } from '../../cms/src/seeds/products';
import type { ProductCatalogItem, ProductGalleryItem } from '../types';

export function galleryForSlug(slug: string, current?: ProductGalleryItem[], title?: string) {
  const local = PRODUCT_GALLERY_SEEDS[slug] || [];
  if (local.length > 0) {
    return {
      galleryTitle: title || 'NUOTRAUKOS',
      gallery: local,
    };
  }
  const cms = (current || []).filter((item) => item.imageUrl);
  return {
    galleryTitle: title || '',
    gallery: cms,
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
