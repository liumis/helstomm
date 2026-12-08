import React, { useState, useEffect } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { fetchHeroBlock } from "../api/hero";
import { FALLBACK_HERO_BLOCK } from "../data/hero";
import { HeroCardIcon } from "./heroIcons";
interface Props {
  onOpenAnalysisModal: () => void;
  onOpenRoiCalculator: () => void;
  navigate: (to: string) => void;
}
export const HeroSection: React.FC<Props> = ({
  onOpenAnalysisModal,
  onOpenRoiCalculator,
  navigate,
}) => {
  const [block, setBlock] = useState(FALLBACK_HERO_BLOCK);
  useEffect(() => {
    fetchHeroBlock().then(setBlock);
  }, []);
  if (!block.enabled) return null;
  const openModel = () => {
    const slug = block.modelTargetSlug || "pastatai";
    navigate(slug.startsWith("/") ? slug : `/${slug}`);
  };
  return (
    <section className="relative text-white pb-12 sm:pb-16 bg-white">
      <div className="bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 md:pt-20 pb-12 md:pb-16">
          {block.badge && (
            <div className="inline-flex items-center px-0 py-0 text-[#b8cd33] font-medium text-xs uppercase tracking-widest mb-5">
              {block.badge}
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight max-w-4xl mx-auto leading-tight mb-6">
            {block.title}
            {block.highlight && (
              <span className="text-[#b8cd33]"> {block.highlight}</span>
            )}
          </h1>
          {block.intro && (
            <p className="text-base sm:text-lg text-slate-200 font-normal max-w-2xl mx-auto mb-10 leading-relaxed">
              {block.intro}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {block.primaryCtaLabel && (
              <button
                onClick={onOpenAnalysisModal}
                className="px-6 py-3 bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium rounded-sm text-sm transition-colors flex items-center space-x-2"
              >
                <span>{block.primaryCtaLabel}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
            {block.secondaryCtaLabel && (
              <button
                onClick={onOpenRoiCalculator}
                className="px-6 py-3 bg-transparent hover:bg-white/10 text-white font-medium rounded-sm text-sm border border-white/40 transition-colors flex items-center space-x-2"
              >
                <ShieldCheck className="w-5 h-5 text-[#b8cd33]" />
                <span>{block.secondaryCtaLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 md:-mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch">
          <button
            type="button"
            onClick={openModel}
            className="lg:col-span-6 group rounded-sm overflow-hidden border border-slate-200 bg-[#c9c4b5] text-left cursor-pointer"
          >
            <div className="relative h-full min-h-[240px] sm:min-h-[320px]">
              <img
                src={block.modelImageUrl}
                alt="Pastato konstrukcinis modelis"
                className="absolute inset-0 w-full h-full object-cover object-[center_45%]"
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-slate-950 text-[#b8cd33] px-3 py-1 rounded-sm text-[10px] sm:text-xs font-medium uppercase tracking-wider">
                Pastato konstrukcinis modelis
              </div>
              <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center space-x-1.5 bg-[#b8cd33] text-slate-950 px-3 py-1.5 rounded-sm text-[10px] sm:text-xs font-medium group-hover:bg-[#a6ba2a]">
                <span>Žiūrėti karkasą</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </button>
          {block.cards.length > 0 && (
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-6 text-center">
              {block.cards.map((card, index) => {
                const onCardClick = () => {
                  if (card.action === "analysis") onOpenAnalysisModal();
                  else if (card.action === "roi") onOpenRoiCalculator();
                  else if (card.targetSlug) {
                    const to = card.targetSlug.startsWith("/")
                      ? card.targetSlug
                      : `/${card.targetSlug}`;
                    navigate(to);
                  }
                };
                return (
                  <button
                    type="button"
                    key={card.id}
                    onClick={onCardClick}
                    className="w-full bg-[#b8cd33] text-slate-950 p-3.5 sm:p-6 rounded-sm border border-[#a6ba2a] transition-colors relative group flex flex-col justify-between items-center text-center cursor-pointer hover:bg-[#a6ba2a]"
                  >
                    <div className="w-full flex flex-col items-center">
                      <div className="w-full flex justify-center items-center mb-3 sm:mb-6 min-h-[48px] sm:min-h-[72px] relative">
                        <span className="absolute left-0 top-0 text-[10px] sm:text-xs font-bold tracking-widest text-slate-950/40">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <HeroCardIcon card={card} />
                      </div>
                      <h3 className="text-sm sm:text-xl font-bold uppercase mb-1.5 sm:mb-2 tracking-tight">
                        {card.title}
                      </h3>
                      {card.description && (
                        <p className="text-slate-900 font-thin text-[11px] sm:text-sm leading-snug sm:leading-relaxed">
                          {card.description}
                        </p>
                      )}
                    </div>
                    {card.ctaLabel && (
                      <span className="mt-3 sm:mt-6 pt-2.5 sm:pt-4 border-t border-slate-950/10 w-full flex items-center justify-center space-x-1 sm:space-x-2 font-medium text-[10px] sm:text-xs group-hover:underline">
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
