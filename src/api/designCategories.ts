import type { DesignCategoryItem } from "../types";
import { FALLBACK_DESIGN_CATEGORIES } from "../data/designCategories";
const STRAPI_URL =
  (import.meta.env.VITE_STRAPI_URL as string | undefined)?.replace(/\/$/, "") ||
  "";
type StrapiMedia = { url?: string };
type StrapiHotspot = {
  title?: string;
  description?: string;
  techDetail?: string;
  xPct?: number;
  yPct?: number;
  file?: StrapiMedia | StrapiMedia[] | null;
};
type StrapiDesignCategory = {
  slug?: string;
  name?: string;
  menuTitle?: string;
  menuIconName?: string;
  badge?: string;
  pageTitle?: string;
  subtitle?: string;
  pageIntro?: string;
  diagramTitle?: string;
  diagramSubtitle?: string;
  diagramImageUrl?: string;
  assemblyTitle?: string;
  assemblyCaption?: string;
  assemblyBackgroundUrl?: string;
  ctaLabel?: string;
  showInMenu?: boolean;
  showOnHome?: boolean;
  cardBadge?: string;
  cardTitle?: string;
  cardDescription?: string;
  cardImageUrl?: string;
  cardBadgeIcon?: "Building" | "Shield" | "Leaf";
  cardTheme?: "standard" | "eco";
  cardTargetSlug?: string;
  cardCtaLabel?: string;
  cardIconKey?: "pastatai" | "inzineriniai" | "tvarus" | "moduliniai";
  sortOrder?: number;
  diagramImage?: StrapiMedia | StrapiMedia[] | null;
  cardImage?: StrapiMedia | StrapiMedia[] | null;
  hotspots?: StrapiHotspot[] | null;
};
const HOTSPOT_TITLE_FIXES: Record<string, string> = {
  "Vandeniui Neprataki Sienos Jungtis": "Vandeniui nepralaidi sienos jungtis",
  "Vandeniui Nepralaidi Sienos Jungtis": "Vandeniui nepralaidi sienos jungtis",
  "Berlyno Sienelės Sulaikymo Karkasas": "Berlyno sienelės sulaikymo karkasas",
  "Surenkamas Rezervuaro Dugno & Sienų Mazgas":
    "Surenkamas rezervuaro dugno ir sienų mazgas",
  "Filigran Dvigubos Sienos Plokštės": "Filigran dvigubos sienos plokštės",
  "Monolitinis Šerdis (Betonavimas)": "Monolitinis šerdis (betonavimas)",
  "Filigran Perdangų Plokštė": "Filigran perdangų plokštė",
  "Termoizoliacinė Jungtis (Balkonai)": "Termoizoliacinė jungtis (balkonai)",
};
const CTA_LABEL_FIXES: Record<string, string> = {
  "Užsakyti Pastato Karkaso Analizę": "Užsakyti pastato karkaso analizę",
  "Užsakyti Projekto Analizę": "Užsakyti projekto analizę",
  "Gauti Inžinerinio Statinio Analizę": "Gauti inžinerinio statinio analizę",
};
function remapLabel(value: string, map: Record<string, string>) {
  return map[value] || value;
}

function mediaUrl(file?: StrapiMedia | StrapiMedia[] | null) {
  const item = Array.isArray(file) ? file[0] : file;
  const url = item?.url;
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${STRAPI_URL}${url}`;
}
function mapCategory(row: StrapiDesignCategory): DesignCategoryItem | null {
  if (!row.slug || !row.name) return null;
  const fallback = FALLBACK_DESIGN_CATEGORIES.find(
    (category) => category.slug === row.slug,
  );
  return {
    id: row.slug,
    slug: row.slug,
    name:
      row.slug === "moduliniai-statiniai"
        ? "Slėptuvės, KAS, priedangos"
        : row.name,
    menuTitle:
      row.slug === "moduliniai-statiniai"
        ? "Slėptuvės, KAS, priedangos"
        : row.menuTitle || row.name,
    menuIconName: row.menuIconName || "Building2",
    badge: row.badge || "",
    pageTitle: row.pageTitle || row.name,
    subtitle: row.subtitle || "",
    pageIntro: row.pageIntro || "",
    diagramTitle: fallback?.diagramTitle || row.diagramTitle || "KONSTRUKCINIS MODELIS",
    diagramSubtitle: fallback?.diagramSubtitle || row.diagramSubtitle || "",
    diagramImageUrl:
      fallback?.diagramImageUrl ||
      mediaUrl(row.diagramImage) ||
      row.diagramImageUrl ||
      "/80456-16320159.webp",
    diagramLabeled: Boolean(fallback?.diagramLabeled),
    diagramZoom: Boolean(fallback?.diagramZoom),
    assemblyTitle: row.assemblyTitle || "",
    assemblyCaption: row.assemblyCaption || "",
    assemblyBackgroundUrl: row.assemblyBackgroundUrl || "",
    ctaLabel: remapLabel(
      row.ctaLabel || "Užsakyti projekto analizę",
      CTA_LABEL_FIXES,
    ),
    showInMenu: row.showInMenu !== false,
    showOnHome: Boolean(row.showOnHome),
    cardBadge:
      row.slug === "moduliniai-statiniai" ? "Slėptuvės" : row.cardBadge || "",
    cardTitle:
      row.slug === "moduliniai-statiniai"
        ? "Slėptuvės, KAS, priedangos"
        : row.cardTitle || row.name,
    cardDescription:
      row.slug === "moduliniai-statiniai"
        ? "Priedangos, KAS ir slėptuvės: konsultacijos, projektavimas, gamyba ir įrengimas."
        : row.cardDescription || "",
    cardImageUrl:
      row.slug === "moduliniai-statiniai"
        ? "/sleptuves/img/hero.jpg"
        : mediaUrl(row.cardImage) || row.cardImageUrl || "",
    cardBadgeIcon: row.cardBadgeIcon || "Building",
    cardTheme: row.cardTheme === "eco" ? "eco" : "standard",
    cardTargetSlug:
      row.slug === "moduliniai-statiniai"
        ? "sleptuves"
        : row.cardTargetSlug || row.slug,
    cardCtaLabel: row.cardCtaLabel || "Sužinoti daugiau",
    cardIconKey: row.cardIconKey || "pastatai",
    sortOrder: Number(row.sortOrder) || 0,
    hotspots: (fallback?.hotspots?.length
      ? fallback.hotspots
      : (row.hotspots || [])
          .filter((item) => item.title)
          .map((item, index) => {
            const title =
              HOTSPOT_TITLE_FIXES[item.title as string] ||
              (item.title as string);
            return {
              id: `${row.slug}-${index}`,
              title,
              description: item.description || "",
              techDetail: item.techDetail || "",
              xPct: Number(item.xPct) || 0,
              yPct: Number(item.yPct) || 0,
              fileUrl: mediaUrl(item.file) || "",
              productSlug: undefined,
            };
          })),
  };
}
export async function fetchDesignCategories(): Promise<DesignCategoryItem[]> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/projektavimai?populate[diagramImage]=true&populate[cardImage]=true&populate[hotspots][populate]=file&sort=sortOrder:asc&pagination[pageSize]=100`,
    );
    if (!response.ok) {
      throw new Error(
        `Strapi projektavimas request failed: ${response.status}`,
      );
    }
    const payload = await response.json();
    const rows: StrapiDesignCategory[] = Array.isArray(payload.data)
      ? payload.data
      : [];
    const items = rows
      .map(mapCategory)
      .filter((item): item is DesignCategoryItem => item !== null);
    if (items.length === 0) return FALLBACK_DESIGN_CATEGORIES;
    const known = new Set(items.map((item) => item.slug));
    const missing = FALLBACK_DESIGN_CATEGORIES.filter(
      (item) => !known.has(item.slug),
    );
    return [...items, ...missing].sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    console.warn(
      "Projektavimas: using local categories because CMS is unavailable.",
      error,
    );
    return FALLBACK_DESIGN_CATEGORIES;
  }
}
export async function fetchDesignCategoryBySlug(
  slug: string,
): Promise<DesignCategoryItem | null> {
  const items = await fetchDesignCategories();
  return items.find((item) => item.slug === slug) || null;
}
export function menuDesignCategories(items: DesignCategoryItem[]) {
  return items.filter((item) => item.showInMenu);
}
export function homeDesignCards(items: DesignCategoryItem[]) {
  return items.filter((item) => item.showOnHome);
}
export function designCategorySlugs(
  items: DesignCategoryItem[] = FALLBACK_DESIGN_CATEGORIES,
) {
  return items.map((item) => item.slug);
}
