import React, { useEffect, useState } from "react";
import { PageView } from "../types";
import { HelstommLogo } from "./HelstommLogo";
import { fetchProducts, menuProducts } from "../api/products";
import { FALLBACK_PRODUCTS } from "../data/productCatalog";
import {
  fetchDesignCategories,
  menuDesignCategories,
} from "../api/designCategories";
import { FALLBACK_DESIGN_CATEGORIES } from "../data/designCategories";
import { fetchHeaderSettings } from "../api/header";
import { FALLBACK_HEADER } from "../data/header";
import { pathForView } from "../routing";
import {
  GraduationCap,
  Leaf,
  Calculator,
  ChevronDown,
  Menu,
  X,
  Building2,
  Compass,
  Shield,
  Building,
  Home,
  Factory,
  Landmark,
  Hammer,
  Container,
  type LucideIcon,
} from "lucide-react";
const GAMINIAI_MENU_ITEMS = [
  { id: "kolonos", title: "Kolonos ir rygeliai" },
  { id: "sijos", title: "Sijos" },
  { id: "cokolio", title: "Cokolio plokštės" },
] as const;

type ProductMenuRow =
  | { kind: "product"; slug: string; title: string; iconUrl: string }
  | { kind: "gaminys"; id: string; title: string };

function buildProductMenu(
  products: { slug: string; menuTitle: string; menuIconUrl?: string }[],
): ProductMenuRow[] {
  const rows: ProductMenuRow[] = [];
  for (const product of products) {
    rows.push({
      kind: "product",
      slug: product.slug,
      title: product.menuTitle,
      iconUrl: product.menuIconUrl || "",
    });
    if (product.slug === "perdangos") {
      GAMINIAI_MENU_ITEMS.forEach((item) =>
        rows.push({ kind: "gaminys", id: item.id, title: item.title }),
      );
    }
  }
  return rows;
}

const DESIGN_MENU_ICONS: Record<string, LucideIcon> = {
  Building2,
  Compass,
  Leaf,
  Home,
  Factory,
  Landmark,
  Hammer,
  Shield,
  Building,
  Container,
};
interface Props {
  activeView: PageView;
  setActiveView: (view: PageView) => void;
  onOpenTrainingModal: () => void;
  onOpenAnalysisModal: () => void;
}
export const Header: React.FC<Props> = ({
  activeView,
  setActiveView,
  onOpenAnalysisModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [products, setProducts] = useState(menuProducts(FALLBACK_PRODUCTS));
  const [designItems, setDesignItems] = useState(
    menuDesignCategories(FALLBACK_DESIGN_CATEGORIES),
  );
  const [labels, setLabels] = useState(FALLBACK_HEADER);
  useEffect(() => {
    fetchProducts().then((items) => setProducts(menuProducts(items)));
    fetchDesignCategories().then((items) =>
      setDesignItems(menuDesignCategories(items)),
    );
    fetchHeaderSettings().then(setLabels);
  }, []);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);
  const productSlugs = products.map((product) => product.slug);
  const designSlugs = designItems.map((item) => item.slug);
  const phoneHref = labels.phone.replace(/\s/g, "");
  const handleNavClick = (view: PageView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openGaminys = (id: string) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    const next = `/#gaminiai?g=${id}`;
    window.history.pushState({}, "", next);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };
  const productMenu = buildProductMenu(products);
  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b border-slate-200/80 ${
        mobileMenuOpen ? "flex max-h-[100dvh] flex-col" : ""
      }`}
    >
      <div className="bg-slate-900 text-white text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-site mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            {labels.companyLine && (
              <span className="hidden sm:inline-block text-slate-400 font-medium">
                {labels.companyLine}
              </span>
            )}
            {labels.phone && (
              <a
                href={`tel:${phoneHref}`}
                className="hover:text-[#b8cd33] font-medium transition-colors"
              >
                {labels.phone}
              </a>
            )}
            {labels.email && (
              <a
                href={`mailto:${labels.email}`}
                className="hidden md:inline hover:text-[#b8cd33] transition-colors"
              >
                {labels.email}
              </a>
            )}
          </div>
          <div className="flex items-center space-x-2">
            {labels.pillMokymai && (
              <button
                onClick={() => handleNavClick("mokymai")}
                className="flex items-center space-x-1.5 px-3 py-1 bg-transparent border border-white/25 hover:border-[#b8cd33] hover:text-[#b8cd33] text-white font-medium rounded-sm transition-colors text-xs"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{labels.pillMokymai}</span>
              </button>
            )}
            {labels.pillEko && (
              <button
                onClick={() => handleNavClick("home")}
                className="flex items-center space-x-1.5 px-3 py-1 bg-transparent border border-white/25 hover:border-[#b8cd33] hover:text-[#b8cd33] text-white font-medium rounded-sm transition-colors text-xs"
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>{labels.pillEko}</span>
              </button>
            )}
            {labels.pillAnalysis && (
              <button
                onClick={onOpenAnalysisModal}
                className="hidden md:flex items-center space-x-1.5 px-3 py-1 bg-transparent border border-white/25 hover:border-[#b8cd33] hover:text-[#b8cd33] text-white font-medium rounded-sm transition-colors text-xs"
              >
                <Calculator className="w-3.5 h-3.5 text-[#b8cd33]" />
                <span>{labels.pillAnalysis}</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="cursor-pointer group flex items-center shrink-0 py-1 pr-8 hover:opacity-90 transition-opacity"
          >
            {labels.logoUrl ? (
              <img
                src={labels.logoUrl}
                alt={labels.brandName}
                className="h-7 sm:h-8 w-auto"
              />
            ) : (
              <HelstommLogo compact className="h-7 sm:h-8 w-auto" />
            )}
          </a>
          <nav className="hidden lg:flex flex-1 items-center justify-end space-x-1 text-sm font-medium text-slate-700">
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("projektavimas")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div
                className={`flex items-center space-x-1 px-3 py-2 rounded-sm transition-colors cursor-pointer select-none ${designSlugs.includes(activeView) ? "bg-[#b8cd33]/20 text-[#54620b] font-medium" : "hover:bg-slate-100 text-slate-700"}`}
              >
                <span>{labels.menuProjektavimas}</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
              {activeDropdown === "projektavimas" && (
                <div className="absolute top-full left-0 w-72 bg-white text-slate-800 rounded-sm border border-[#C9CED6] p-2.5 space-y-1 z-50">
                  {labels.designDropdownLabel && (
                    <div className="text-[10px] font-medium uppercase tracking-widest text-[#5F6F0E] px-3 py-1.5 border-b border-[#E4E7EC] mb-1">
                      {labels.designDropdownLabel}
                    </div>
                  )}
                  {designItems.map((item) => {
                    const Icon =
                      DESIGN_MENU_ICONS[item.menuIconName] || Building2;
                    return (
                      <a
                        key={item.slug}
                        href={
                          item.slug === "moduliniai-statiniai"
                            ? "/sleptuves/"
                            : pathForView(item.slug as PageView)
                        }
                        onClick={(e) => {
                          if (item.slug === "moduliniai-statiniai") return;
                          e.preventDefault();
                          handleNavClick(item.slug as PageView);
                        }}
                        className="w-full text-left px-3 py-2 text-sm font-medium hover:bg-[#F6F7F9] rounded-sm text-slate-800 flex items-center space-x-2.5 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#b8cd33] transition-transform" />
                        <span>{item.menuTitle}</span>
                      </a>
                    );
                  })}
                  {labels.designDropdownFooter && (
                    <div className="pt-2 border-t border-[#E4E7EC] mt-2 space-y-1">
                      <button
                        onClick={() => handleNavClick("pastatai")}
                        className="w-full text-left px-3 py-1.5 text-xs text-slate-500 hover:text-slate-900 flex items-center justify-between transition-colors"
                      >
                        <span>{labels.designDropdownFooter}</span>
                        <span className="text-[#b8cd33]">→</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("produktai")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div
                className={`flex items-center space-x-1 px-3 py-2 rounded-sm transition-colors cursor-pointer select-none ${productSlugs.includes(activeView) ? "bg-[#b8cd33]/20 text-[#54620b] font-medium" : "hover:bg-slate-100 text-slate-700"}`}
              >
                <span>{labels.menuProduktai}</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
              {activeDropdown === "produktai" && (
                <div className="absolute top-full left-0 w-72 bg-white text-slate-800 rounded-sm border border-[#C9CED6] p-2.5 space-y-1 z-50">
                  {labels.productsDropdownLabel && (
                    <div className="text-[10px] font-medium uppercase tracking-widest text-[#5F6F0E] px-3 py-1.5 border-b border-[#E4E7EC] mb-1">
                      {labels.productsDropdownLabel}
                    </div>
                  )}
                  {productMenu.map((item) =>
                    item.kind === "gaminys" ? (
                      <a
                        key={item.id}
                        href={`/#gaminiai?g=${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openGaminys(item.id);
                        }}
                        className="w-full text-left px-3 py-2 text-sm font-medium hover:bg-[#F6F7F9] rounded-sm text-slate-800 flex items-center justify-between gap-2 transition-colors"
                      >
                        <span>{item.title}</span>
                        <span className="bg-[#b8cd33] text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase shrink-0">
                          NAUJA
                        </span>
                      </a>
                    ) : (
                      <a
                        key={item.slug}
                        href={pathForView(item.slug as PageView)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.slug as PageView);
                        }}
                        className="w-full text-left px-3 py-2 text-sm font-medium hover:bg-[#F6F7F9] rounded-sm text-slate-800 flex items-center space-x-2.5 transition-colors"
                      >
                        {item.iconUrl && (
                          <img
                            src={item.iconUrl}
                            alt=""
                            className="w-5 h-5 object-contain transition-transform"
                          />
                        )}
                        <span>{item.title}</span>
                      </a>
                    ),
                  )}
                  {labels.productsDropdownFooter && (
                    <div className="pt-2 border-t border-[#E4E7EC] mt-2 space-y-1">
                      <button
                        onClick={() => handleNavClick("home")}
                        className="w-full text-left px-3 py-1.5 text-xs text-slate-500 hover:text-slate-900 flex items-center justify-between transition-colors"
                      >
                        <span>{labels.productsDropdownFooter}</span>
                        <span className="text-[#b8cd33]">→</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <a
              href={pathForView("gamyba")}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("gamyba");
              }}
              className={`px-3 py-2 rounded-sm transition-colors ${activeView === "gamyba" ? "bg-[#b8cd33]/20 text-[#54620b] font-medium" : "hover:bg-slate-100 text-slate-700"}`}
            >
              {labels.menuGamyba}
            </a>
            <a
              href="/sleptuves/"
              className="px-3 py-2 rounded-sm transition-colors hover:bg-slate-100 text-slate-700"
            >
              Slėptuvės
            </a>
            <a
              href={pathForView("igyyvendinti-projektai")}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("igyyvendinti-projektai");
              }}
              className={`px-3 py-2 rounded-sm transition-colors ${activeView === "igyyvendinti-projektai" ? "bg-[#b8cd33]/20 text-[#54620b] font-medium" : "hover:bg-slate-100 text-slate-700"}`}
            >
              {labels.menuProjektai}
            </a>
            <a
              href={pathForView("dokumentai")}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("dokumentai");
              }}
              className={`px-3 py-2 rounded-sm transition-colors ${activeView === "dokumentai" ? "bg-[#b8cd33]/20 text-[#54620b] font-medium" : "hover:bg-slate-100 text-slate-700"}`}
            >
              {labels.menuDokumentai}
            </a>
            <a
              href={pathForView("skaiciuokles")}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("skaiciuokles");
              }}
              className={`relative px-3 py-2 rounded-sm bg-[#b8cd33] text-slate-950 font-medium hover:bg-[#a6ba2a] transition-colors ${activeView === "skaiciuokles" ? "ring-2 ring-slate-900/15" : ""}`}
            >
              Skaičiuoklės
              <span className="absolute -top-2 -right-2 bg-slate-950 text-white text-[9px] font-bold tracking-wide px-1.5 py-0.5 rounded-sm">
                NAUJA
              </span>
            </a>
            <a
              href={pathForView("tinklarastis")}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("tinklarastis");
              }}
              className={`px-3 py-2 rounded-sm transition-colors ${activeView === "tinklarastis" ? "bg-[#b8cd33]/20 text-[#54620b] font-medium" : "hover:bg-slate-100 text-slate-700"}`}
            >
              {labels.menuTinklarastis}
            </a>
          </nav>
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="lg:hidden min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white border-b border-slate-200 px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="font-medium text-slate-400 text-xs uppercase tracking-wider mb-2">
            {labels.mobileNavLabel}
          </div>
          <button
            onClick={() => handleNavClick("home")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            {labels.mobileHome}
          </button>
          <div className="space-y-1 pl-2">
            <div className="text-xs font-medium text-[#b8cd33] uppercase tracking-wider pt-2">
              {labels.menuProjektavimas}:
            </div>
            {designItems.map((item) => (
              <button
                key={item.slug}
                onClick={() => {
                  if (item.slug === "moduliniai-statiniai") {
                    window.location.assign("/sleptuves/");
                    return;
                  }
                  handleNavClick(item.slug as PageView);
                }}
                className="w-full text-left text-sm py-1.5 text-slate-700 hover:text-slate-950 font-medium"
              >
                • {item.menuTitle}
              </button>
            ))}
          </div>
          <div className="space-y-1 pl-2">
            <div className="text-xs font-medium text-[#b8cd33] uppercase tracking-wider pt-2">
              {labels.menuProduktai}:
            </div>
            {productMenu.map((item) =>
              item.kind === "gaminys" ? (
                <button
                  key={item.id}
                  onClick={() => openGaminys(item.id)}
                  className="w-full text-left text-sm py-1.5 text-slate-700 hover:text-slate-950 font-medium flex items-center justify-between gap-2"
                >
                  <span>• {item.title}</span>
                  <span className="bg-[#b8cd33] text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase">
                    NAUJA
                  </span>
                </button>
              ) : (
                <button
                  key={item.slug}
                  onClick={() => handleNavClick(item.slug as PageView)}
                  className="w-full text-left text-sm py-1.5 text-slate-700 hover:text-slate-950"
                >
                  • {item.title}
                </button>
              ),
            )}
          </div>
          <button
            onClick={() => handleNavClick("gamyba")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            {labels.menuGamyba}
          </button>
          <a
            href="/sleptuves/"
            className="block w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            Slėptuvės
          </a>
          <button
            onClick={() => handleNavClick("igyyvendinti-projektai")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            {labels.menuProjektai}
          </button>
          <button
            onClick={() => handleNavClick("pastatai")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            {labels.mobilePastatai}
          </button>
          <button
            onClick={() => handleNavClick("dokumentai")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            {labels.mobileDokumentai}
          </button>
          <button
            onClick={() => handleNavClick("skaiciuokles")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100 flex items-center justify-between"
          >
            <span>Skaičiuoklės</span>
            <span className="bg-slate-950 text-white text-[9px] font-bold tracking-wide px-1.5 py-0.5 rounded-sm">
              NAUJA
            </span>
          </button>
          <button
            onClick={() => handleNavClick("tinklarastis")}
            className="w-full text-left font-medium text-slate-900 py-2 border-b border-slate-100"
          >
            {labels.mobileTinklarastis}
          </button>
          <div className="pt-2 space-y-2">
            {labels.mobileMokymaiCta && (
              <button
                onClick={() => handleNavClick("mokymai")}
                className="w-full py-2.5 bg-slate-900 text-white font-medium rounded-sm text-xs flex items-center justify-center space-x-2"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{labels.mobileMokymaiCta}</span>
              </button>
            )}
            {labels.mobileAnalysisCta && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAnalysisModal();
                }}
                className="w-full py-2.5 bg-slate-900 text-white font-medium rounded-sm text-xs flex items-center justify-center space-x-2"
              >
                <Calculator className="w-4 h-4 text-[#b8cd33]" />
                <span>{labels.mobileAnalysisCta}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
