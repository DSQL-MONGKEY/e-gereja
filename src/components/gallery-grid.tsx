"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { MediaImage } from "@/components/ui/media-image";
import type { GalleryPhoto } from "@/lib/types";

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : photos[activeIndex];

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(() => {
    setActiveIndex((index) => (index === null ? null : (index + 1) % photos.length));
  }, [photos.length]);
  const previous = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + photos.length) % photos.length,
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, next, previous]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative block overflow-hidden rounded-2xl border border-line bg-cream text-left"
            aria-label={photo.caption ? `Perbesar foto: ${photo.caption}` : "Perbesar foto"}
          >
            <div className="relative aspect-[4/3]">
              <MediaImage
                src={photo.src}
                alt={photo.caption || "Foto kegiatan Gereja Emmanuel"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            {photo.caption && (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-3 text-xs leading-5 text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {photo.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 sm:p-8"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            autoFocus
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-paper/50 hover:text-paper sm:right-6 sm:top-6"
            aria-label="Tutup pratinjau"
          >
            <X className="size-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previous();
                }}
                className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-paper/50 hover:text-paper sm:left-6"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  next();
                }}
                className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-paper/50 hover:text-paper sm:right-6"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}

          <div
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] max-h-[80vh] w-full overflow-hidden rounded-2xl bg-ink">
              <MediaImage
                src={active.src}
                alt={active.caption || "Foto kegiatan Gereja Emmanuel"}
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-paper/70">
              <p className="text-sm">{active.caption}</p>
              <p className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-paper/40">
                {activeIndex! + 1} / {photos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
