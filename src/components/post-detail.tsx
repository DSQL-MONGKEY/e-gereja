import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { ShareButtons } from "@/components/share-buttons";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { MediaImage } from "@/components/ui/media-image";
import { Prose } from "@/components/ui/prose";
import type { Post } from "@/lib/types";
import { formatDate, readingTime } from "@/lib/utils";

export function PostDetail({
  post,
  related,
  basePath,
  label,
}: {
  post: Post;
  related: Post[];
  basePath: "/warta" | "/renungan";
  label: string;
}) {
  return (
    <article>
      <section className="border-b border-line">
        <div className="container-page py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { label: "Beranda", href: "/" },
              { label, href: basePath },
              { label: post.title },
            ]}
          />
          <div className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone={post.type === "renungan" ? "sand" : "sage"}>{post.category}</Badge>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {formatDate(post.publishedAt)}
              </span>
              <span className="size-1 rounded-full bg-line" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {readingTime(post.content)} menit baca
              </span>
            </div>
            <h1 className="mt-5 font-display text-[2.7rem] leading-[1.02] sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{post.excerpt}</p>
            <p className="mt-5 text-xs text-muted">Oleh {post.author}</p>
          </div>
        </div>
      </section>

      <div className="container-page py-8 sm:py-12">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-cream">
          <MediaImage
            src={post.coverImage}
            alt={post.title}
            sizes="(max-width: 1024px) 100vw, 80vw"
            priority
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
          <div>
            <Prose content={post.content} />

            {post.pdfUrl && (
              <div className="mt-8">
                <a
                  href={post.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Unduh lampiran PDF
                </a>
              </div>
            )}

            <div className="mt-10 border-t border-line pt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Bagikan
              </p>
              <ShareButtons title={post.title} />
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Penulis
              </p>
              <p className="mt-2 font-display text-xl">{post.author}</p>
              <p className="mt-1 text-xs text-muted">{formatDate(post.publishedAt)}</p>
            </div>

            {related.length > 0 && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Baca juga
                </p>
                <div className="mt-4 space-y-4">
                  {related.map((item) => (
                    <PostCard key={item.id} post={item} variant="compact" />
                  ))}
                </div>
              </div>
            )}

            <Link href={basePath} className="link-underline">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Kembali ke {label.toLowerCase()}
            </Link>
          </aside>
        </div>
      </div>
    </article>
  );
}
