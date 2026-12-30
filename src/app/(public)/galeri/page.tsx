import type { Metadata } from "next";
import { AlbumCard } from "@/components/album-card";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getAlbums } from "@/lib/content";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Potret kebersamaan dan kegiatan jemaat Gereja Emmanuel: ibadah, bakti sosial, retreat, dan pelayanan.",
};

export default async function GaleriPage() {
  const albums = await getAlbums();

  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Potret kebersamaan"
        description="Momen-momen kecil yang mengingatkan kita bahwa iman bertumbuh dalam kebersamaan."
        image="/images/community.jpg"
        imageAlt="Kebersamaan jemaat Gereja Emmanuel"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="eyebrow">Album</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">Cerita dalam gambar</h2>
            </div>
            <p className="text-xs text-muted">{albums.length} album</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {albums.map((album, index) => (
              <Reveal key={album.id} delay={index * 60}>
                <AlbumCard album={album} priority={index < 3} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
