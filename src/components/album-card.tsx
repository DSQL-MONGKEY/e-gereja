import Link from "next/link";
import { MediaImage } from "@/components/ui/media-image";
import type { GalleryAlbum } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

export function AlbumCard({
  album,
  className,
  priority = false,
}: {
  album: GalleryAlbum;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link href={`/galeri/${album.slug}`} className={cn("group block", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-cream">
        <MediaImage
          src={album.coverImage}
          alt={album.title}
          sizes="(max-width: 768px) 50vw, 25vw"
          priority={priority}
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-paper sm:p-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-paper/60">
            {formatDate(album.eventDate, "MMMM yyyy")}
          </p>
          <h3 className="mt-1.5 font-display text-xl leading-tight sm:text-2xl">{album.title}</h3>
          <p className="mt-1.5 text-[10px] text-paper/60">{album.photos.length} foto</p>
        </div>
      </div>
    </Link>
  );
}
