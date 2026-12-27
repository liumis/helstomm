import React, { useEffect, useMemo, useState } from "react";
import { fetchProjektaiSettings } from "../api/projektai";
import { FALLBACK_PROJEKTAI } from "../data/pageChrome";
import {
  GALLERY_ALBUMS,
  GALLERY_FILTERS,
  albumMatchesCategory,
} from "../data/galleryAlbums";
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";

interface Props {
  onOpenAnalysisModal: () => void;
}

export const ProjectsSection: React.FC<Props> = ({ onOpenAnalysisModal }) => {
  const [page, setPage] = useState(FALLBACK_PROJEKTAI);
  const [selectedCategory, setSelectedCategory] = useState<string>("visi");
  const [openAlbumId, setOpenAlbumId] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchProjektaiSettings().then((settings) => {
      if (!cancelled) setPage(settings);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const albums = useMemo(
    () => GALLERY_ALBUMS.filter((album) => albumMatchesCategory(album, selectedCategory)),
    [selectedCategory],
  );
  const openAlbum = GALLERY_ALBUMS.find((album) => album.id === openAlbumId) || null;

  useEffect(() => {
    if (photoIndex === null || !openAlbum) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhotoIndex(null);
      if (event.key === "ArrowRight") {
        setPhotoIndex((current) =>
          current === null ? 0 : (current + 1) % openAlbum.photos.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setPhotoIndex((current) =>
          current === null
            ? 0
            : (current - 1 + openAlbum.photos.length) % openAlbum.photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photoIndex, openAlbum]);

  return (
    <section id="projektai-realizacija" className="py-20 bg-slate-50">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          {page.badge && (
            <span className="text-[#b8cd33] font-medium uppercase text-xs tracking-widest bg-[#b8cd33]/20 px-3 py-1 rounded-sm inline-block mb-6">
              {page.badge}
            </span>
          )}
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 uppercase tracking-tight">
            {page.title}
            {page.highlight && (
              <span className="text-[#b8cd33]">{page.highlight}</span>
            )}
          </h2>
          {page.intro && (
            <p className="text-slate-600 font-medium text-sm md:text-base mt-5">
              {page.intro}
            </p>
          )}
        </div>

        {!openAlbum && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-sm text-xs font-medium transition-colors cursor-pointer ${selectedCategory === cat.slug ? "bg-slate-900 text-[#b8cd33] " : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {!openAlbum && albums.length === 0 && (
          <div className="text-center py-16 bg-white rounded-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900">{page.emptyTitle}</h3>
            <button
              onClick={() => setSelectedCategory("visi")}
              className="mt-4 px-4 py-2 bg-[#b8cd33] text-slate-950 font-medium text-xs rounded-sm cursor-pointer"
            >
              {page.emptyCta}
            </button>
          </div>
        )}

        {!openAlbum && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {albums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => {
                  setOpenAlbumId(album.id);
                  setPhotoIndex(null);
                }}
                className="bg-white rounded-sm border border-slate-200 overflow-hidden transition-all flex flex-col text-left group cursor-pointer"
              >
                <div className="h-36 sm:h-52 overflow-hidden relative bg-slate-100">
                  <img
                    src={album.coverUrl}
                    alt={album.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-slate-900/80 text-[#b8cd33] text-[9px] sm:text-[10px] font-medium px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm uppercase">
                    {album.categoryLabel}
                  </div>
                </div>
                <div className="p-3 sm:p-6 space-y-2">
                  <h3 className="text-xs sm:text-lg font-bold text-slate-900 line-clamp-2 leading-snug">
                    {album.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs text-slate-500 pt-1.5 border-t border-slate-100">
                    <span>{album.photos.length} nuotr.</span>
                    {album.location && (
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{album.location}</span>
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {openAlbum && (
          <div>
            <button
              type="button"
              onClick={() => {
                setOpenAlbumId(null);
                setPhotoIndex(null);
              }}
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-950"
            >
              <ArrowLeft className="w-4 h-4" />
              Visos galerijos
            </button>
            <h3 className="text-xl sm:text-3xl font-bold text-slate-900 mb-6">
              {openAlbum.title}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {openAlbum.photos.map((photo, idx) => (
                <button
                  key={photo.imageUrl}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  className="aspect-[4/3] overflow-hidden rounded-sm border border-slate-200 bg-slate-100"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption || openAlbum.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={onOpenAnalysisModal}
                className="px-8 py-3.5 bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium rounded-sm text-sm"
              >
                {page.analysisCta}
              </button>
            </div>
          </div>
        )}
      </div>

      {openAlbum && photoIndex !== null && openAlbum.photos[photoIndex] && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setPhotoIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={openAlbum.photos[photoIndex].caption || openAlbum.title}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white"
            onClick={() => setPhotoIndex(null)}
            aria-label="Uždaryti"
          >
            <X className="w-7 h-7" />
          </button>
          <button
            type="button"
            className="absolute left-3 text-white"
            onClick={(event) => {
              event.stopPropagation();
              setPhotoIndex((current) =>
                current === null
                  ? 0
                  : (current - 1 + openAlbum.photos.length) % openAlbum.photos.length,
              );
            }}
            aria-label="Ankstesnė nuotrauka"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <img
            src={openAlbum.photos[photoIndex].imageUrl}
            alt={openAlbum.photos[photoIndex].caption || openAlbum.title}
            className="max-h-[88vh] max-w-[92vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="absolute right-3 text-white"
            onClick={(event) => {
              event.stopPropagation();
              setPhotoIndex((current) =>
                current === null ? 0 : (current + 1) % openAlbum.photos.length,
              );
            }}
            aria-label="Kita nuotrauka"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </section>
  );
};
