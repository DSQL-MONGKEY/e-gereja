import type { Metadata } from "next";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getCategories, getPublishedPosts } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Warta",
  description:
    "Warta, pengumuman, dan kabar terbaru dari Gereja Emmanuel. Ikuti kegiatan dan pelayanan jemaat.",
};

const PAGE_SIZE = 6;

function buildHref(params: { q?: string; kategori?: string; page?: number }) {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.kategori) search.set("kategori", params.kategori);
  if (params.page && params.page > 1) search.set("page", String(params.page));
  const query = search.toString();
  return query ? `/warta?${query}` : "/warta";
}

export default async function WartaPage(props: PageProps<"/warta">) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const kategori =
    typeof searchParams.kategori === "string" ? searchParams.kategori.trim() : "";
  const requestedPage = Number(searchParams.page);
  const [posts, categories] = await Promise.all([getPublishedPosts("warta"), getCategories()]);

  const filtered = posts.filter((post) => {
    const matchesCategory = !kategori || post.category === kategori;
    const haystack = `${post.title} ${post.excerpt} ${post.content}`.toLowerCase();
    const matchesQuery = !q || haystack.includes(q.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const requestedPageNumber = Number.isFinite(requestedPage) ? requestedPage : 1;
  const pinned =
    !q && !kategori && requestedPageNumber === 1
      ? filtered.find((post) => post.isPinned) ?? null
      : null;
  const listSource = pinned ? filtered.filter((post) => post.id !== pinned.id) : filtered;
  const totalPages = Math.max(1, Math.ceil(listSource.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, requestedPageNumber), totalPages);
  const visiblePosts = listSource.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <>
      <PageHero
        eyebrow="Warta"
        title="Kabar dari komunitas kami"
        description="Pengumuman, kegiatan, dan cerita terbaru dari kehidupan jemaat Gereja Emmanuel."
        image="/images/congregation.jpg"
        imageAlt="Jemaat Gereja Emmanuel mengikuti ibadah"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <Link
                href={buildHref({ q })}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  !kategori
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-muted hover:border-ink hover:text-ink",
                )}
              >
                Semua
              </Link>
              {categories.map((category) => (
                <Link
                  key={category}
                  href={buildHref({ q, kategori: category })}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    kategori === category
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-muted hover:border-ink hover:text-ink",
                  )}
                >
                  {category}
                </Link>
              ))}
            </div>

            <form action="/warta" method="get" role="search" className="flex w-full gap-2 lg:w-80">
              {kategori && <input type="hidden" name="kategori" value={kategori} />}
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  name="q"
                  defaultValue={q}
                  placeholder="Cari warta..."
                  aria-label="Cari warta"
                  className="field pl-9"
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">
                Cari
              </button>
            </form>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <p>
              {filtered.length} warta
              {kategori ? ` dalam kategori ${kategori}` : ""}
              {q ? ` untuk “${q}”` : ""}
            </p>
            {(q || kategori) && (
              <Link href="/warta" className="font-medium text-ink underline underline-offset-4">
                Hapus filter
              </Link>
            )}
          </div>

          {pinned && (
            <Reveal className="mt-8">
              <PostCard post={pinned} variant="featured" />
            </Reveal>
          )}

          {visiblePosts.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post, index) => (
                <Reveal key={post.id} delay={index * 60}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                title="Belum ada warta yang cocok"
                description="Coba kata kunci lain atau lihat semua warta yang sudah terbit."
                action={
                  <ButtonLink href="/warta" variant="secondary" size="sm">
                    Lihat semua warta
                  </ButtonLink>
                }
              />
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
              {currentPage > 1 ? (
                <ButtonLink
                  href={buildHref({ q, kategori, page: currentPage - 1 })}
                  variant="secondary"
                  size="sm"
                >
                  <ChevronLeft className="size-3.5" aria-hidden="true" />
                  Sebelumnya
                </ButtonLink>
              ) : (
                <span />
              )}
              <span className="text-xs text-muted">
                Halaman {currentPage} dari {totalPages}
              </span>
              {currentPage < totalPages ? (
                <ButtonLink
                  href={buildHref({ q, kategori, page: currentPage + 1 })}
                  variant="secondary"
                  size="sm"
                >
                  Berikutnya
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </ButtonLink>
              ) : (
                <span />
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
