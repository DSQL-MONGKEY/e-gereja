import type { Metadata } from "next";
import { ArrowRight, Quote } from "lucide-react";
import { PostCard } from "@/components/post-card";
import { ButtonLink } from "@/components/ui/button-link";
import { MediaImage } from "@/components/ui/media-image";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getPublishedPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Renungan",
  description:
    "Renungan singkat untuk menemani perjalanan iman Anda. Bacaan, doa, dan refleksi dari Gereja Emmanuel.",
};

export default async function RenunganPage() {
  const renungan = await getPublishedPosts("renungan");
  const featured = renungan[0] ?? null;
  const rest = renungan.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Renungan"
        title="Jeda untuk jiwa"
        description="Bacaan singkat untuk menemani perjalanan iman Anda di tengah ritme yang sibuk."
        image="/images/church-3.jpg"
        imageAlt="Ruang ibadah yang tenang"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          {featured && (
            <Reveal>
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-cream lg:aspect-auto lg:min-h-[26rem]">
                  <MediaImage
                    src={featured.coverImage}
                    alt={featured.title}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    priority
                  />
                </div>
                <div className="flex flex-col justify-center rounded-3xl border border-line bg-white p-7 sm:p-10">
                  <Quote className="size-8 text-sage/50" aria-hidden="true" />
                  <blockquote className="mt-5 font-display text-2xl leading-[1.3] sm:text-4xl">
                    “{featured.excerpt}”
                  </blockquote>
                  <div className="mt-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-dark">
                      {featured.author} · {formatDate(featured.publishedAt)}
                    </p>
                    <h2 className="mt-2 font-display text-2xl">{featured.title}</h2>
                    <ButtonLink
                      href={`/renungan/${featured.slug}`}
                      variant="secondary"
                      size="sm"
                      className="mt-5"
                    >
                      Baca renungan
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="mt-12">
              <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="eyebrow">Arsip renungan</p>
                  <h2 className="mt-3 font-display text-3xl">Bacaan sebelumnya</h2>
                </div>
                <p className="text-xs text-muted">{rest.length} renungan</p>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, index) => (
                  <Reveal key={post.id} delay={index * 60}>
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
