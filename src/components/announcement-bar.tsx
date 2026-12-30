"use client";

import { ArrowUpRight, Megaphone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Announcement } from "@/lib/types";

export function AnnouncementBar({ announcement }: { announcement: Announcement | null }) {
  const [visible, setVisible] = useState(true);

  if (!announcement || !visible) return null;

  return (
    <div role="region" aria-label="Pengumuman" className="bg-sage-dark text-paper">
      <div className="container-page flex items-center gap-3 py-2.5">
        <Megaphone className="hidden size-4 shrink-0 text-paper/70 sm:block" aria-hidden="true" />
        <p className="min-w-0 flex-1 text-[11px] leading-5 sm:text-[12px]">
          <span className="font-semibold uppercase tracking-[0.14em] text-paper/60">
            Pengumuman
          </span>
          <span className="mx-2 text-paper/30">/</span>
          {announcement.linkUrl ? (
            <Link
              href={announcement.linkUrl}
              className="text-paper/95 underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
            >
              {announcement.message}
            </Link>
          ) : (
            <span className="text-paper/95">{announcement.message}</span>
          )}
        </p>
        {announcement.linkUrl && (
          <Link
            href={announcement.linkUrl}
            className="hidden shrink-0 items-center gap-1 text-[11px] font-semibold underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper sm:inline-flex"
          >
            {announcement.linkLabel ?? "Selengkapnya"}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        )}
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="grid size-7 shrink-0 place-items-center rounded-full text-paper/60 transition-colors hover:bg-paper/10 hover:text-paper"
          aria-label="Tutup pengumuman"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
