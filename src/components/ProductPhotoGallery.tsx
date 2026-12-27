import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface ProductPhoto {
  caption?: string;
  imageUrl: string;
}

interface Props {
  title?: string;
  photos: ProductPhoto[];
  pageTitle: string;
}

export const ProductPhotoGallery: React.FC<Props> = ({
  title,
  photos,
  pageTitle,
}) => {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  useEffect(() => {
    if (galleryIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryIndex(null);
      if (event.key === "ArrowRight" && photos.length) {
        setGalleryIndex((current) =>
          current === null ? 0 : (current + 1) % photos.length,
        );
      }
      if (event.key === "ArrowLeft" && photos.length) {
        setGalleryIndex((current) =>
          current === null
            ? 0
            : (current - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [galleryIndex, photos.length]);

  if (photos.length === 0) return null;

  return (
    <>
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 uppercase tracking-tight text-center mb-10">
          {title || "NUOTRAUKOS"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {photos.map((photo, idx) => (
            <button
              key={`${photo.imageUrl}-${idx}`}
              type="button"
              onClick={() => setGalleryIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200 bg-slate-100 text-left"
            >
              <img
                src={photo.imageUrl}
                alt={photo.caption || pageTitle}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain bg-white"
              />
              {photo.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-slate-950/70 px-2 py-1.5 text-[11px] text-white">
                  {photo.caption}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {galleryIndex !== null && photos[galleryIndex] && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setGalleryIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={photos[galleryIndex].caption || "Nuotrauka"}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white"
            onClick={() => setGalleryIndex(null)}
            aria-label="Uždaryti"
          >
            <X className="w-7 h-7" />
          </button>
          <button
            type="button"
            className="absolute left-3 text-white"
            onClick={(event) => {
              event.stopPropagation();
              setGalleryIndex((current) =>
                current === null
                  ? 0
                  : (current - 1 + photos.length) % photos.length,
              );
            }}
            aria-label="Ankstesnė nuotrauka"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <img
            src={photos[galleryIndex].imageUrl}
            alt={photos[galleryIndex].caption || pageTitle}
            className="max-h-[88vh] max-w-[92vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="absolute right-3 text-white"
            onClick={(event) => {
              event.stopPropagation();
              setGalleryIndex((current) =>
                current === null ? 0 : (current + 1) % photos.length,
              );
            }}
            aria-label="Kita nuotrauka"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </>
  );
};
