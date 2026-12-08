import React, { useState } from "react";
import { Info, FileCode, ArrowRight } from "lucide-react";
import { isOpenableFile } from "../lib/files";
interface Hotspot {
  id: string;
  title: string;
  xPct: number;
  yPct: number;
  description: string;
  techDetail: string;
  fileUrl?: string;
  productSlug?: string;
}
interface Props {
  title: string;
  subtitle: string;
  imageUrl: string;
  hotspots: Hotspot[];
  labeledImage?: boolean;
  navigate?: (to: string) => void;
}
function productPathForHotspot(hs: Hotspot) {
  if (hs.productSlug) {
    return hs.productSlug.startsWith("/")
      ? hs.productSlug
      : `/${hs.productSlug}`;
  }
  const title = hs.title.toLowerCase();
  if (
    title.includes("perdang") ||
    title.includes("halfslab") ||
    title.includes("half slab")
  )
    return "/perdangos";
  if (title.includes("balkon") || title.includes("termoizoliacin"))
    return "/balkonai";
  if (title.includes("thermal")) return "/thermal-siena";
  if (
    title.includes("berlyn") ||
    title.includes("rezervuar") ||
    title.includes("vandeni") ||
    title.includes("pralaid") ||
    title.includes("atramin") ||
    title.includes("sparnin") ||
    title.includes("pamat") ||
    title.includes("tunel")
  )
    return "/inzineriniai";
  return "/dviguba-siena";
}
export const InteractiveDiagram: React.FC<Props> = ({
  title,
  subtitle,
  imageUrl,
  hotspots,
  labeledImage = false,
  navigate,
}) => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(
    hotspots[0] || null,
  );
  return (
    <div className="bg-slate-900 text-white rounded-sm p-6 md:p-10 border border-slate-800 space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-[#b8cd33] font-medium text-xs uppercase tracking-widest bg-[#b8cd33]/10 px-3 py-1 rounded-sm inline-block">
          Interaktyvus konstrukcijos modelis
        </span>
        <h3 className="text-2xl md:text-4xl font-bold uppercase text-white tracking-tight">
          {title}
        </h3>
        <p className="text-slate-300 text-sm font-medium"> {subtitle} </p>
      </div>
      {/* Main Diagram Canvas with Hotspots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Visual Canvas */}
        <div
          className={`lg:col-span-8 bg-white rounded-sm border border-slate-200 relative overflow-hidden group min-h-[360px] flex items-center justify-center ${labeledImage ? "p-2 md:p-3" : "p-4 md:p-6"}`}
        >
          <img
            src={imageUrl}
            alt={title}
            className={`w-auto object-contain mx-auto ${labeledImage ? "max-h-[520px] lg:max-h-[560px]" : "max-h-[420px] filter brightness-105 contrast-105"}`}
          />
          {!labeledImage &&
            hotspots.map((hs) => {
            const isSelected = activeHotspot?.id === hs.id;
            return (
              <div
                key={hs.id}
                style={{ top: `${hs.yPct}%`, left: `${hs.xPct}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
                onClick={() => setActiveHotspot(hs)}
              >
                <div className="relative flex items-center group/hs">
                  {/* Pulse Effect */}
                  <div
                    className={`w-8 h-8 rounded-sm flex items-center justify-center transition-colors ${isSelected ? "bg-[#b8cd33] text-slate-950" : "bg-slate-800 text-white hover:bg-[#b8cd33] hover:text-slate-950"}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-sm bg-current"></span>
                  </div>
                  {/* Hotspot Label Pill matching mockup */}
                  <div
                    className={`ml-2 px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${isSelected ? "bg-[#b8cd33] text-slate-950 ring-2 ring-white" : "bg-slate-900/90 text-slate-200 border border-slate-700 hover:border-[#b8cd33]"}`}
                  >
                    {hs.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Selected Hotspot Details Box */}
        <div className="lg:col-span-4 bg-slate-800/90 rounded-sm p-6 border border-slate-700 space-y-4">
          <div className="flex items-center space-x-2 text-[#b8cd33] font-medium text-xs uppercase tracking-wider">
            <Info className="w-4 h-4" /> <span>Konstrukcinis mazgas</span>
          </div>
          {labeledImage && hotspots.length > 0 && (
            <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
              {hotspots.map((hs) => {
                const isSelected = activeHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setActiveHotspot(hs)}
                    className={`text-left px-2.5 py-1.5 rounded-sm text-[11px] font-medium leading-snug transition-colors ${isSelected ? "bg-[#b8cd33] text-slate-950" : "bg-slate-900/80 text-slate-200 border border-slate-700 hover:border-[#b8cd33]"}`}
                  >
                    {hs.title}
                  </button>
                );
              })}
            </div>
          )}
          {activeHotspot && (
            <div className="space-y-3 animate-in fade-in duration-200">
              <h4 className="text-xl font-bold text-white">
                {activeHotspot.title}
              </h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                {activeHotspot.description}
              </p>
              <div className="bg-slate-900 p-3.5 rounded-sm border border-slate-700 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">
                  Techninis parametras:
                </span>
                <p className="text-xs font-semibold text-[#b8cd33]">
                  {activeHotspot.techDetail}
                </p>
              </div>
              {isOpenableFile(activeHotspot.fileUrl) ? (
                <a
                  href={activeHotspot.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium rounded-sm text-xs transition-colors flex items-center justify-center space-x-1.5"
                >
                  <FileCode className="w-4 h-4" />
                  <span>Atsisiųsti mazgo DWG / PDF</span>
                </a>
              ) : (
                <a
                  href={productPathForHotspot(activeHotspot)}
                  onClick={(event) => {
                    if (!navigate) return;
                    event.preventDefault();
                    navigate(productPathForHotspot(activeHotspot));
                  }}
                  className="w-full py-2.5 bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium rounded-sm text-xs transition-colors flex items-center justify-center space-x-1.5"
                >
                  <span>Žiūrėti produktą</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
