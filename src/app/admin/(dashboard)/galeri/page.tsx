import type { Metadata } from "next";
import { ExternalLink, Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { MediaImage } from "@/components/ui/media-image";
import { getAlbums } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Galeri — Panel Pengurus",
};

export default async function AdminGaleriPage() {
  const albums = await getAlbums();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Galeri"
        description="Kelola album foto kegiatan dan pelayanan jemaat."
        action={
          <ButtonLink href="/admin/galeri/baru" size="sm">
            <Plus className="size-3.5" aria-hidden="true" />
            Buat album
          </ButtonLink>
        }
      />

      {albums.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {albums.map((album) => (
            <div
              key={album.id}
              className="overflow-hidden rounded-2xl border border-line bg-white"
            >
              <div className="relative aspect-[16/10] bg-cream">
                <MediaImage
                  src={album.coverImage}
                  alt={album.title}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {formatDate(album.eventDate, "MMMM yyyy")} · {album.photos.length} foto
                </p>
                <h2 className="mt-2 font-display text-xl leading-tight">{album.title}</h2>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">
                  {album.description}
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-line pt-4">
                  <Link
                    href={`/admin/galeri/${album.id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                    Edit
                  </Link>
                  <Link
                    href={`/galeri/${album.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    Lihat
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Belum ada album"
          description="Buat album pertama untuk menampilkan dokumentasi kegiatan gereja."
          action={
            <ButtonLink href="/admin/galeri/baru" size="sm">
              <Plus className="size-3.5" aria-hidden="true" />
              Buat album
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
