import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { ConfirmSubmitButton, SubmitButton } from "@/components/ui/submit-button";
import { deleteAnnouncementAction, saveAnnouncementAction } from "@/lib/actions";
import type { Announcement } from "@/lib/types";
import { toDateInputValue } from "@/lib/utils";

export function AnnouncementForm({ announcement }: { announcement?: Announcement }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <form
        action={saveAnnouncementAction}
        className="rounded-2xl border border-line bg-white p-5 sm:p-6"
      >
        {announcement && <input type="hidden" name="id" value={announcement.id} />}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <label htmlFor="message" className="field-label">
              Isi pengumuman
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={3}
              defaultValue={announcement?.message ?? ""}
              className="field resize-y"
              placeholder="Contoh: Pendaftaran Retreat Pemuda dibuka hingga 31 Desember 2026."
            />
          </div>
          <div>
            <label htmlFor="linkUrl" className="field-label">
              Tautan (opsional)
            </label>
            <input
              id="linkUrl"
              name="linkUrl"
              defaultValue={announcement?.linkUrl ?? ""}
              className="field"
              placeholder="/agenda/retreat-pemuda"
            />
          </div>
          <div>
            <label htmlFor="linkLabel" className="field-label">
              Label tautan
            </label>
            <input
              id="linkLabel"
              name="linkLabel"
              defaultValue={announcement?.linkLabel ?? ""}
              className="field"
              placeholder="Info retreat"
            />
          </div>
          <div>
            <label htmlFor="startsAt" className="field-label">
              Mulai tampil
            </label>
            <input
              id="startsAt"
              name="startsAt"
              type="date"
              defaultValue={toDateInputValue(announcement?.startsAt ?? today)}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="endsAt" className="field-label">
              Selesai tampil
            </label>
            <input
              id="endsAt"
              name="endsAt"
              type="date"
              defaultValue={toDateInputValue(announcement?.endsAt ?? today)}
              className="field"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={announcement?.isActive ?? true}
              className="size-4 accent-sage"
            />
            Aktifkan pengumuman ini
          </label>
          <div className="flex flex-wrap gap-2">
            {announcement && (
              <Link href="/admin/pengumuman" className="btn btn-ghost btn-sm">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Batal
              </Link>
            )}
            <SubmitButton>
              <Save className="size-4" aria-hidden="true" />
              {announcement ? "Simpan perubahan" : "Tambah pengumuman"}
            </SubmitButton>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-muted">
          Hanya satu pengumuman aktif yang ditampilkan di bagian atas website. Mengaktifkan
          pengumuman ini akan menonaktifkan pengumuman lain.
        </p>
      </form>

      {announcement && (
        <form action={deleteAnnouncementAction} className="mt-4">
          <input type="hidden" name="id" value={announcement.id} />
          <ConfirmSubmitButton message="Hapus pengumuman ini?">
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus pengumuman
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}
