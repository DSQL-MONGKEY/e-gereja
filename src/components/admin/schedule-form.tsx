import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { ConfirmSubmitButton, SubmitButton } from "@/components/ui/submit-button";
import { deleteScheduleAction, saveScheduleAction } from "@/lib/actions";
import type { ServiceSchedule } from "@/lib/types";

const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export function ScheduleForm({ schedule }: { schedule?: ServiceSchedule }) {
  return (
    <div>
      <form action={saveScheduleAction} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        {schedule && <input type="hidden" name="id" value={schedule.id} />}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="title" className="field-label">
              Nama ibadah / kegiatan
            </label>
            <input
              id="title"
              name="title"
              required
              defaultValue={schedule?.title ?? ""}
              className="field"
              placeholder="Contoh: Ibadah Minggu Pagi"
            />
          </div>
          <div>
            <label htmlFor="day" className="field-label">
              Hari
            </label>
            <select
              id="day"
              name="day"
              defaultValue={schedule?.day ?? "Minggu"}
              className="field"
            >
              {days.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="time" className="field-label">
              Waktu
            </label>
            <input
              id="time"
              name="time"
              defaultValue={schedule?.time ?? ""}
              className="field"
              placeholder="07.00"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="location" className="field-label">
              Lokasi
            </label>
            <input
              id="location"
              name="location"
              defaultValue={schedule?.location ?? ""}
              className="field"
              placeholder="Aula Utama"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="notes" className="field-label">
              Catatan (opsional)
            </label>
            <input
              id="notes"
              name="notes"
              defaultValue={schedule?.notes ?? ""}
              className="field"
              placeholder="Ibadah keluarga dan umum"
            />
          </div>
          <div>
            <label htmlFor="sortOrder" className="field-label">
              Urutan
            </label>
            <input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={1}
              defaultValue={schedule?.sortOrder ?? 1}
              className="field"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="isActive"
                defaultChecked={schedule?.isActive ?? true}
                className="size-4 accent-sage"
              />
              Tampilkan di website
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <SubmitButton>
            <Save className="size-4" aria-hidden="true" />
            {schedule ? "Simpan perubahan" : "Tambah jadwal"}
          </SubmitButton>
          {schedule && (
            <Link href="/admin/jadwal" className="btn btn-ghost btn-sm">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Batal
            </Link>
          )}
        </div>
      </form>

      {schedule && (
        <form action={deleteScheduleAction} className="mt-4">
          <input type="hidden" name="id" value={schedule.id} />
          <ConfirmSubmitButton message="Hapus jadwal ini?">
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus jadwal
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}
