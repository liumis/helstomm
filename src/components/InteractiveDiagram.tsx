import React, { useEffect, useState } from "react";
import { Info, FileCode, ArrowRight } from "lucide-react";
import { isOpenableFile } from "../lib/files";
import { pathForView } from "../routing";
import type { PageView } from "../types";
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
  zoomImage?: boolean;
  navigate?: (to: string) => void;
}
function productPathForHotspot(hs: Hotspot) {
  const slug = hs.productSlug?.replace(/^\//, "");
  if (slug) return pathForView(slug as PageView);
  const title = hs.title.toLowerCase();
  if (
    title.includes("perdang") ||
    title.includes("halfslab") ||
    title.includes("half slab")
  )
    return pathForView("perdangos");
  if (title.includes("balkon") || title.includes("termoizoliacin"))
    return pathForView("balkonai");
  if (title.includes("thermal")) return pathForView("thermal-siena");
  return pathForView("dviguba-siena");
}
export const InteractiveDiagram: React.FC<Props> = ({
  title,
  subtitle,
  imageUrl,
  hotspots,
  labeledImage = false,
  zoomImage = false,
  navigate,
}) => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(
    hotspots[0] || null,
  );
  const [pinLit, setPinLit] = useState(true);

  useEffect(() => {
    const clearPin = () => setPinLit(false);
    window.addEventListener("scroll", clearPin, { passive: true });
    return () => window.removeEventListener("scroll", clearPin);
  }, []);

  const selectHotspot = (hs: Hotspot) => {
    setActiveHotspot(hs);
    setPinLit(true);
  };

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
          className={`lg:col-span-8 bg-white rounded-sm border border-slate-200 overflow-hidden group ${zoomImage ? "p-0" : labeledImage ? "relative min-h-[360px] flex items-center justify-center p-2 md:p-3" : "relative min-h-[360px] flex items-center justify-center p-4 md:p-6"}`}
        >
          <div
            className={
              zoomImage
                ? "relative w-full overflow-hidden aspect-[16/10] min-h-[420px] lg:min-h-[540px]"
                : "contents"
            }
          >
          <img
            src={imageUrl}
            alt={title}
            className={
              zoomImage
                ? "absolute inset-0 w-full h-full object-cover object-center"
                : `relative w-auto object-contain mx-auto ${labeledImage ? "max-h-[520px] lg:max-h-[560px]" : "max-h-[420px] filter brightness-105 contrast-105"}`
            }
          />
          {!labeledImage &&
            hotspots.map((hs) => {
            const isSelected = pinLit && activeHotspot?.id === hs.id;
            const path = productPathForHotspot(hs);
            const labelLeft = hs.xPct > 68;
            return (
              <a
                key={hs.id}
                href={path}
                style={{
                  top: `${hs.yPct}%`,
                  left: `${hs.xPct}%`,
                  zIndex: isSelected ? 30 : 10,
                }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:z-30 no-underline hover:no-underline"
                onMouseEnter={() => selectHotspot(hs)}
                onClick={(event) => {
                  selectHotspot(hs);
                  if (!navigate) return;
                  event.preventDefault();
                  navigate(path);
                }}
              >
                <div
                  className={`relative flex items-center group/hs ${labelLeft ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-sm flex items-center justify-center transition-colors ${isSelected ? "bg-[#b8cd33] text-slate-950" : "bg-slate-800 text-white hover:bg-[#b8cd33] hover:text-slate-950"}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-sm bg-current"></span>
                  </div>
                  <div
                    className={`${labelLeft ? "mr-2" : "ml-2"} px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap no-underline transition-colors ${isSelected ? "bg-[#b8cd33] text-slate-950 ring-2 ring-white" : "bg-slate-900/90 text-slate-200 border border-slate-700 hover:border-[#b8cd33]"}`}
                  >
                    {hs.title}
                  </div>
                </div>
              </a>
            );
          })}
          </div>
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
                    onClick={() => selectHotspot(hs)}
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
