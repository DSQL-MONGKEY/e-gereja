import { ArrowLeft, Save, Send, Trash2 } from "lucide-react";
import Link from "next/link";
import { CoverPicker } from "@/components/admin/cover-picker";
import { ConfirmSubmitButton, SubmitButton } from "@/components/ui/submit-button";
import { deleteEventAction, saveEventAction } from "@/lib/actions";
import type { ChurchEvent } from "@/lib/types";
import { toDateInputValue } from "@/lib/utils";

export function EventForm({ event }: { event?: ChurchEvent }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <form action={saveEventAction}>
        {event && <input type="hidden" name="id" value={event.id} />}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="field-label">
                    Nama agenda
                  </label>
                  <input
                    id="title"
                    name="title"
                    required
                    defaultValue={event?.title ?? ""}
                    className="field"
                    placeholder="Contoh: Ibadah Natal 2026"
                  />
                </div>
                <div>
                  <label htmlFor="slug" className="field-label">
                    Slug
                  </label>
                  <input
                    id="slug"
                    name="slug"
                    defaultValue={event?.slug ?? ""}
                    className="field font-mono text-[13px]"
                    placeholder="otomatis-dari-nama"
                  />
                  <p className="mt-1.5 text-[11px] text-muted">
                    Kosongkan untuk dibuat otomatis dari nama agenda.
                  </p>
                </div>
                <div>
                  <label htmlFor="description" className="field-label">
                    Deskripsi
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={9}
                    defaultValue={event?.description ?? ""}
                    className="field resize-y"
                    placeholder="Jelaskan acara, siapa yang bisa ikut, dan hal yang perlu dibawa."
                  />
                </div>
              </div>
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
                    defaultValue={event?.status ?? "draft"}
                    className="field"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Terbit</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="startDate" className="field-label">
                    Tanggal mulai
                  </label>
                  <input
                    id="startDate"
                    name="startDate"
                    type="date"
                    required
                    defaultValue={toDateInputValue(event?.startDate ?? today)}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="endDate" className="field-label">
                    Tanggal selesai (opsional)
                  </label>
                  <input
                    id="endDate"
                    name="endDate"
                    type="date"
                    defaultValue={toDateInputValue(event?.endDate ?? "")}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="field-label">
                    Waktu
                  </label>
                  <input
                    id="time"
                    name="time"
                    defaultValue={event?.time ?? "18.00 WIB"}
                    className="field"
                    placeholder="18.00 WIB"
                  />
                </div>
                <div>
                  <label htmlFor="location" className="field-label">
                    Lokasi
                  </label>
                  <input
                    id="location"
                    name="location"
                    defaultValue={event?.location ?? ""}
                    className="field"
                    placeholder="Aula Utama Gereja Emmanuel"
                  />
                </div>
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
                <Link href="/admin/agenda" className="btn btn-ghost btn-sm">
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
                  defaultValue={event?.coverImage ?? "/images/church-interior.jpg"}
                />
              </div>
            </div>
          </aside>
        </div>
      </form>

      {event && (
        <form action={deleteEventAction} className="mt-6 border-t border-line pt-4">
          <input type="hidden" name="id" value={event.id} />
          <ConfirmSubmitButton
            message="Hapus agenda ini? Tindakan ini tidak dapat dibatalkan."
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus agenda
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}
