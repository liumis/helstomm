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
  return (
    <section className="relative text-white pb-12 sm:pb-16 bg-white">
      <div
        className="relative overflow-hidden min-h-[320px] sm:min-h-[380px] lg:min-h-[480px]"
        style={{
          /* Matches baked sky in hero_filigran_panels.png so edges don't seam */
          background:
            "linear-gradient(180deg, #64748D 0%, #4A5A72 28%, #354366 58%, #202F4C 100%)",
        }}
      >
        {/* Top-aligned; PNG left edge is alpha-faded into the matching sky gradient (no seam) */}
        <img
          src={`${block.backgroundUrl}${block.backgroundUrl.includes("?") ? "&" : "?"}v=panels-fade3`}
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 w-[min(100%,90vw,1400px)] h-auto select-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(32,47,76,0.82) 0%, rgba(32,47,76,0.45) 28%, rgba(32,47,76,0.12) 48%, rgba(32,47,76,0) 62%)",
          }}
        />
        <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8 text-left pt-12 md:pt-16 lg:pt-20 pb-12 md:pb-16 flex items-center min-h-[320px] sm:min-h-[380px] lg:min-h-[480px]">
          <div className="max-w-md lg:max-w-lg">
            {block.badge && (
              <div className="inline-flex items-center px-0 py-0 text-[#b8cd33] font-medium text-xs uppercase tracking-widest mb-5">
                {block.badge}
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight mb-6">
              {block.title}
              {block.highlight && (
                <span className="block text-[#b8cd33]">
                  {block.highlight.trim()}
                </span>
              )}
            </h1>
            {block.intro && (
              <p className="text-base sm:text-lg text-slate-200 font-normal max-w-md mb-10 leading-relaxed">
                {block.intro}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-start gap-3">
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
      </div>
      {block.cards.length > 0 && (
        <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8 -mt-6 md:-mt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 text-center">
            {block.cards.map((card, index) => {
              const isLastOdd =
                index === block.cards.length - 1 &&
                block.cards.length % 2 !== 0;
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
                  className={`w-full bg-[#b8cd33] text-slate-950 p-3.5 sm:p-6 rounded-sm border border-[#a6ba2a] transition-colors relative group flex flex-col justify-between items-center text-center cursor-pointer hover:bg-[#a6ba2a] ${isLastOdd ? "col-span-2 lg:col-span-1 max-w-md mx-auto" : ""}`}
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
        </div>
      )}
    </section>
  );
};
