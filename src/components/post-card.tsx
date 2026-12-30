import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MediaImage } from "@/components/ui/media-image";
import type { Post } from "@/lib/types";
import { cn, formatDateShort, readingTime } from "@/lib/utils";

type PostCardVariant = "featured" | "default" | "compact" | "minimal";

function postHref(post: Post) {
  return post.type === "renungan" ? `/renungan/${post.slug}` : `/warta/${post.slug}`;
}

function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted",
        className,
      )}
    >
      <Badge tone={post.type === "renungan" ? "sand" : "sage"}>{post.category}</Badge>
      <span>{formatDateShort(post.publishedAt)}</span>
      <span className="size-1 rounded-full bg-line" aria-hidden="true" />
      <span>{readingTime(post.content)} menit baca</span>
    </div>
  );
}

export function PostCard({
  post,
  variant = "default",
  className,
}: {
  post: Post;
  variant?: PostCardVariant;
  className?: string;
}) {
  const href = postHref(post);

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className={cn(
          "group grid grid-cols-[7rem_1fr] gap-4 rounded-2xl border border-line bg-white p-3 transition-colors hover:border-ink/25 sm:grid-cols-[8.5rem_1fr]",
          className,
        )}
      >
        <div className="relative aspect-square overflow-hidden rounded-xl bg-cream">
          <MediaImage
            src={post.coverImage}
            alt={post.title}
            sizes="140px"
            className="transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center py-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-sage-dark">
            {post.category}
          </p>
          <h3 className="mt-1.5 line-clamp-2 font-display text-lg leading-[1.2] transition-colors group-hover:text-sage-dark">
            {post.title}
          </h3>
          <p className="mt-2 text-[11px] text-muted">{formatDateShort(post.publishedAt)}</p>
        </div>
      </Link>
    );
  }

  if (variant === "minimal") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex items-start justify-between gap-4 border-b border-line py-5 transition-colors last:border-0",
          className,
        )}
      >
        <div className="min-w-0">
          <PostMeta post={post} />
          <h3 className="mt-3 font-display text-xl leading-[1.25] transition-colors group-hover:text-sage-dark sm:text-2xl">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</p>
        </div>
        <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <article
        className={cn(
          "group overflow-hidden rounded-2xl border border-line bg-white card-lift",
          className,
        )}
      >
        <Link href={href} className="block">
          <div className="relative aspect-[16/10] overflow-hidden bg-cream">
            <MediaImage
              src={post.coverImage}
              alt={post.title}
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {post.isPinned && (
              <span className="absolute left-4 top-4">
                <Badge tone="dark">Pilihan</Badge>
              </span>
            )}
          </div>
          <div className="p-6 sm:p-8">
            <PostMeta post={post} />
            <h3 className="mt-5 max-w-2xl font-display text-3xl leading-[1.06] transition-colors group-hover:text-sage-dark sm:text-4xl">
              {post.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{post.excerpt}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
              Baca selengkapnya
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-line bg-white card-lift",
        className,
      )}
    >
      <Link href={href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-cream">
          <MediaImage
            src={post.coverImage}
            alt={post.title}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-5 sm:p-6">
          <PostMeta post={post} />
          <h3 className="mt-4 font-display text-xl leading-[1.2] transition-colors group-hover:text-sage-dark sm:text-2xl">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
