import {
  ExternalLink,
  Pencil,
  Plus,
  Send,
  Undo2,
} from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { togglePostStatusAction } from "@/lib/actions";
import type { Post, PostType } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

const tabs = [
  { value: "", label: "Semua" },
  { value: "published", label: "Terbit" },
  { value: "draft", label: "Draft" },
  { value: "archived", label: "Arsip" },
];

export function PostList({
  posts,
  type,
  statusFilter,
}: {
  posts: Post[];
  type: PostType;
  statusFilter?: string;
}) {
  const isRenungan = type === "renungan";
  const listHref = isRenungan ? "/admin/renungan" : "/admin/warta";
  const publicBase = isRenungan ? "/renungan" : "/warta";
  const label = isRenungan ? "Renungan" : "Warta";
  const filtered = statusFilter
    ? posts.filter((post) => post.status === statusFilter)
    : posts;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={label}
        description={
          isRenungan
            ? "Kelola bahan renungan dan refleksi untuk jemaat."
            : "Kelola warta, pengumuman, dan kabar kegiatan gereja."
        }
        action={
          <ButtonLink href={`${listHref}/baru`} size="sm">
            <Plus className="size-3.5" aria-hidden="true" />
            Tulis {label.toLowerCase()}
          </ButtonLink>
        }
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const href = tab.value ? `${listHref}?status=${tab.value}` : listHref;
          const active = (statusFilter ?? "") === tab.value;
          return (
            <Link
              key={tab.value}
              href={href}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-white text-muted hover:border-ink hover:text-ink",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                <tr>
                  <th className="px-5 py-3">Judul</th>
                  <th className="px-5 py-3">Kategori</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Tanggal</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((post) => (
                  <tr key={post.id} className="transition-colors hover:bg-cream/40">
                    <td className="max-w-[22rem] px-5 py-4">
                      <Link
                        href={`${listHref}/${post.id}`}
                        className="block truncate font-medium transition-colors hover:text-sage-dark"
                      >
                        {post.title}
                      </Link>
                      <p className="mt-0.5 truncate font-mono text-[10px] text-muted">
                        /{post.slug}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">{post.category}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={post.status} />
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">
                      {formatDate(post.publishedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`${listHref}/${post.id}`}
                          className="btn btn-ghost btn-sm px-2"
                          aria-label={`Edit ${post.title}`}
                          title="Edit"
                        >
                          <Pencil className="size-3.5" aria-hidden="true" />
                        </Link>
                        {post.status === "published" && (
                          <Link
                            href={`${publicBase}/${post.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm px-2"
                            aria-label={`Lihat ${post.title}`}
                            title="Lihat di website"
                          >
                            <ExternalLink className="size-3.5" aria-hidden="true" />
                          </Link>
                        )}
                        <form action={togglePostStatusAction}>
                          <input type="hidden" name="id" value={post.id} />
                          <input type="hidden" name="returnTo" value={listHref} />
                          <button
                            type="submit"
                            className="btn btn-ghost btn-sm px-2"
                            aria-label={
                              post.status === "published"
                                ? `Jadikan draft: ${post.title}`
                                : `Terbitkan: ${post.title}`
                            }
                            title={
                              post.status === "published" ? "Jadikan draft" : "Terbitkan"
                            }
                          >
                            {post.status === "published" ? (
                              <Undo2 className="size-3.5" aria-hidden="true" />
                            ) : (
                              <Send className="size-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          title={`Belum ada ${label.toLowerCase()}`}
          description={
            statusFilter
              ? "Tidak ada konten dengan status ini. Coba filter lain."
              : `Mulai dengan menulis ${label.toLowerCase()} pertama untuk jemaat.`
          }
          action={
            <ButtonLink href={`${listHref}/baru`} size="sm">
              <Plus className="size-3.5" aria-hidden="true" />
              Tulis {label.toLowerCase()}
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
