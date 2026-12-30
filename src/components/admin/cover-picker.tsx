"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { MediaImage } from "@/components/ui/media-image";
import { imageLibrary } from "@/lib/images";
import { cn } from "@/lib/utils";

export function CoverPicker({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue: string;
}) {
  const [value, setValue] = useState(defaultValue || imageLibrary[0].src);
  const selected = imageLibrary.find((image) => image.src === value);

  return (
    <div>
      <input type="hidden" name={name} value={value} />
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-cream">
        <MediaImage src={value} alt={selected?.label ?? "Gambar terpilih"} sizes="320px" />
      </div>
      <p className="mt-2 text-[11px] text-muted">
        {selected?.label ?? "Gambar kustom"}
      </p>
      <div className="mt-3 grid max-h-56 grid-cols-4 gap-2 overflow-y-auto pr-1">
        {imageLibrary.map((image) => {
          const active = image.src === value;
          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setValue(image.src)}
              className={cn(
                "group relative aspect-square overflow-hidden rounded-lg border-2 transition-colors",
                active ? "border-sage" : "border-transparent hover:border-line",
              )}
              title={image.label}
              aria-label={`Pilih gambar: ${image.label}`}
            >
              <MediaImage src={image.src} alt={image.label} sizes="80px" />
              {active && (
                <span className="absolute inset-0 grid place-items-center bg-ink/40">
                  <span className="grid size-5 place-items-center rounded-full bg-paper text-sage-dark">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[10px] leading-4 text-muted">
        Pustaka gambar demo. Ganti dengan foto asli gereja saat produksi.
      </p>
    </div>
  );
}
