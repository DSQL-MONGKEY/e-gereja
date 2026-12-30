import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { CoverPicker } from "@/components/admin/cover-picker";
import { PhotoEditor } from "@/components/admin/photo-editor";
import { ConfirmSubmitButton, SubmitButton } from "@/components/ui/submit-button";
import { deleteAlbumAction, saveAlbumAction } from "@/lib/actions";
import type { GalleryAlbum } from "@/lib/types";
import { toDateInputValue } from "@/lib/utils";

export function AlbumForm({ album }: { album?: GalleryAlbum }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <form action={saveAlbumAction}>
        {album && <input type="hidden" name="id" value={album.id} />}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="field-label">
                    Nama album
                  </label>
                  <input
                    id="title"
                    name="title"
                    required
                    defaultValue={album?.title ?? ""}
                    className="field"
                    placeholder="Contoh: Paskah 2026"
                  />
                </div>
                <div>
                  <label htmlFor="slug" className="field-label">
                    Slug
                  </label>
                  <input
                    id="slug"
                    name="slug"
                    defaultValue={album?.slug ?? ""}
                    className="field font-mono text-[13px]"
                    placeholder="otomatis-dari-nama"
                  />
                </div>
                <div>
                  <label htmlFor="description" className="field-label">
                    Deskripsi
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    defaultValue={album?.description ?? ""}
                    className="field resize-y"
                    placeholder="Cerita singkat tentang album ini."
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Foto album
              </p>
              <p className="mt-1 text-[11px] leading-5 text-muted">
                Tambahkan foto dari pustaka demo, lalu beri keterangan bila perlu.
              </p>
              <div className="mt-4">
                <PhotoEditor name="photos" defaultPhotos={album?.photos ?? []} />
              </div>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Detail album
              </p>
              <div className="mt-4">
                <label htmlFor="eventDate" className="field-label">
                  Tanggal kegiatan
                </label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  defaultValue={toDateInputValue(album?.eventDate ?? today)}
                  className="field"
                />
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <SubmitButton pendingLabel="Menyimpan...">
                  <Save className="size-4" aria-hidden="true" />
                  Simpan album
                </SubmitButton>
                <Link href="/admin/galeri" className="btn btn-ghost btn-sm">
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
                  defaultValue={album?.coverImage ?? "/images/church-interior.jpg"}
                />
              </div>
            </div>
          </aside>
        </div>
      </form>

      {album && (
        <form action={deleteAlbumAction} className="mt-6 border-t border-line pt-4">
          <input type="hidden" name="id" value={album.id} />
          <ConfirmSubmitButton
            message="Hapus album ini beserta semua referensi fotonya? Tindakan ini tidak dapat dibatalkan."
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus album
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}
