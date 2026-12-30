import { ArrowLeft, Save, Send, Trash2 } from "lucide-react";
import Link from "next/link";
import { CoverPicker } from "@/components/admin/cover-picker";
import { ConfirmSubmitButton, SubmitButton } from "@/components/ui/submit-button";
import { deletePostAction, savePostAction } from "@/lib/actions";
import type { Post, PostType } from "@/lib/types";
import { toDateInputValue } from "@/lib/utils";

export function PostForm({
  post,
  type,
  categories,
}: {
  post?: Post;
  type: PostType;
  categories: string[];
}) {
  const isRenungan = type === "renungan";
  const listHref = isRenungan ? "/admin/renungan" : "/admin/warta";
  const label = isRenungan ? "Renungan" : "Warta";
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <form action={savePostAction}>
        <input type="hidden" name="type" value={type} />
        {post && <input type="hidden" name="id" value={post.id} />}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="field-label">
                    Judul
                  </label>
                  <input
                    id="title"
                    name="title"
                    required
                    defaultValue={post?.title ?? ""}
                    className="field"
                    placeholder={isRenungan ? "Judul renungan" : "Judul warta"}
                  />
                </div>
                <div>
                  <label htmlFor="slug" className="field-label">
                    Slug
                  </label>
                  <input
                    id="slug"
                    name="slug"
                    defaultValue={post?.slug ?? ""}
                    className="field font-mono text-[13px]"
                    placeholder="otomatis-dari-judul"
                  />
                  <p className="mt-1.5 text-[11px] text-muted">
                    Kosongkan untuk dibuat otomatis dari judul.
                  </p>
                </div>
                <div>
                  <label htmlFor="excerpt" className="field-label">
                    Ringkasan
                  </label>
                  <textarea
                    id="excerpt"
                    name="excerpt"
                    rows={3}
                    defaultValue={post?.excerpt ?? ""}
                    className="field resize-y"
                    placeholder="Satu atau dua kalimat yang muncul di daftar dan beranda."
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <label htmlFor="content" className="field-label">
                Isi {label.toLowerCase()}
              </label>
              <textarea
                id="content"
                name="content"
                rows={18}
                defaultValue={post?.content ?? ""}
                className="field resize-y font-mono text-[13px] leading-6"
                placeholder={
                  "Tulis isi di sini.\n\n## Subjudul\n\nParagraf baru dipisahkan dengan baris kosong.\n\n- Poin pertama\n- Poin kedua"
                }
              />
              <p className="mt-2 text-[11px] leading-5 text-muted">
                Format sederhana: <code>##</code> untuk subjudul, <code>-</code> untuk daftar,{" "}
                <code>&gt;</code> untuk kutipan, <code>**teks**</code> untuk tebal.
              </p>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Publikasi
              </p>
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="status" className="field-label">
                    Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    defaultValue={post?.status ?? "draft"}
                    className="field"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Terbit</option>
                    <option value="archived">Arsip</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="publishedAt" className="field-label">
                    Tanggal terbit
                  </label>
                  <input
                    id="publishedAt"
                    name="publishedAt"
                    type="date"
                    defaultValue={toDateInputValue(post?.publishedAt ?? today)}
                    className="field"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="isPinned"
                    defaultChecked={post?.isPinned ?? false}
                    className="size-4 accent-sage"
                  />
                  Pin di beranda
                </label>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <SubmitButton name="intent" value="publish" pendingLabel="Menerbitkan...">
                  <Send className="size-4" aria-hidden="true" />
                  Simpan &amp; terbitkan
                </SubmitButton>
                <SubmitButton name="intent" value="save" variant="secondary">
                  <Save className="size-4" aria-hidden="true" />
                  Simpan
                </SubmitButton>
                <Link href={listHref} className="btn btn-ghost btn-sm">
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Batal
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Gambar sampul
              </p>
              <div className="mt-3">
                <CoverPicker
                  name="coverImage"
                  defaultValue={post?.coverImage ?? "/images/church-interior.jpg"}
                />
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-line bg-white p-5">
              <div>
                <label htmlFor="category" className="field-label">
                  Kategori
                </label>
                <input
                  id="category"
                  name="category"
                  list="category-options"
                  defaultValue={post?.category ?? (isRenungan ? "Renungan" : "Umum")}
                  className="field"
                />
                <datalist id="category-options">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>
              <div>
                <label htmlFor="author" className="field-label">
                  Penulis
                </label>
                <input
                  id="author"
                  name="author"
                  defaultValue={post?.author ?? "Sekretariat Gereja"}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pdfUrl" className="field-label">
                  URL PDF (opsional)
                </label>
                <input
                  id="pdfUrl"
                  name="pdfUrl"
                  type="url"
                  defaultValue={post?.pdfUrl ?? ""}
                  className="field"
                  placeholder="https://..."
                />
              </div>
            </div>
          </aside>
        </div>
      </form>

      {post && (
        <form action={deletePostAction} className="mt-6 border-t border-line pt-4">
          <input type="hidden" name="id" value={post.id} />
          <input type="hidden" name="returnTo" value={listHref} />
          <ConfirmSubmitButton
            message={`Hapus ${label.toLowerCase()} ini? Tindakan ini tidak dapat dibatalkan.`}
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus {label.toLowerCase()}
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}
