"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { MediaImage } from "@/components/ui/media-image";
import { imageLibrary } from "@/lib/images";
import type { GalleryPhoto } from "@/lib/types";

function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function PhotoEditor({
  name,
  defaultPhotos,
}: {
  name: string;
  defaultPhotos: GalleryPhoto[];
}) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(defaultPhotos);

  function addPhoto(src: string) {
    if (!src) return;
    setPhotos((current) => [
      ...current,
      {
        id: newId(),
        src,
        caption: "",
      },
    ]);
  }

  function removePhoto(id: string) {
    setPhotos((current) => current.filter((photo) => photo.id !== id));
  }

  function updateCaption(id: string, caption: string) {
    setPhotos((current) =>
      current.map((photo) => (photo.id === id ? { ...photo, caption } : photo)),
    );
  }

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(photos)} />

      <div className="space-y-3">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-3 sm:flex-row sm:items-center"
          >
            <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-cream">
              <MediaImage src={photo.src} alt={photo.caption || "Foto album"} sizes="80px" />
            </div>
            <input
              value={photo.caption}
              onChange={(event) => updateCaption(photo.id, event.target.value)}
              className="field flex-1"
              placeholder="Keterangan foto (opsional)"
              aria-label="Keterangan foto"
            />
            <button
              type="button"
              onClick={() => removePhoto(photo.id)}
              className="btn btn-ghost self-end px-2 text-red-700 hover:text-red-800 sm:self-auto"
              aria-label="Hapus foto"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      {photos.length === 0 && (
        <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-xs text-muted">
          Belum ada foto. Tambahkan dari pustaka di bawah.
        </p>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value=""
          onChange={(event) => {
            addPhoto(event.target.value);
            event.target.value = "";
          }}
          className="field flex-1"
          aria-label="Tambah foto dari pustaka"
        >
          <option value="">Pilih gambar untuk ditambahkan...</option>
          {imageLibrary.map((image) => (
            <option key={image.src} value={image.src}>
              {image.label}
            </option>
          ))}
        </select>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
          <Plus className="size-3.5" aria-hidden="true" />
          {photos.length} foto
        </span>
      </div>
    </div>
  );
}
