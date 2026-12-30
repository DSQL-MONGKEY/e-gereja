import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlbumCard } from "@/components/album-card";
import { GalleryGrid } from "@/components/gallery-grid";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getAlbumBySlug, getAlbums } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export async function generateMetadata(
  props: PageProps<"/galeri/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const album = await getAlbumBySlug(slug);

  if (!album) return { title: "Album tidak ditemukan" };

  return {
    title: album.title,
    description: album.description,
    openGraph: {
      title: album.title,
      description: album.description,
      images: [{ url: album.coverImage, alt: album.title }],
    },
  };
}

export default async function AlbumDetailPage(props: PageProps<"/galeri/[slug]">) {
  const { slug } = await props.params;
  const album = await getAlbumBySlug(slug);

  if (!album) notFound();

  const albums = await getAlbums();
  const otherAlbums = albums.filter((item) => item.id !== album.id).slice(0, 3);

  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { label: "Beranda", href: "/" },
              { label: "Galeri", href: "/galeri" },
              { label: album.title },
            ]}
          />
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-dark">
                {formatDate(album.eventDate, "MMMM yyyy")} · {album.photos.length} foto
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.02] sm:text-6xl">
                {album.title}
              </h1>
              {album.description && (
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{album.description}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="container-page">
          <GalleryGrid photos={album.photos} />
        </div>
      </section>

      {otherAlbums.length > 0 && (
        <section className="border-t border-line bg-cream py-12 sm:py-16">
          <div className="container-page">
            <div className="border-b border-line pb-5">
              <p className="eyebrow">Album lain</p>
              <h2 className="mt-3 font-display text-3xl">Lihat juga</h2>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {otherAlbums.map((item) => (
                <AlbumCard key={item.id} album={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
