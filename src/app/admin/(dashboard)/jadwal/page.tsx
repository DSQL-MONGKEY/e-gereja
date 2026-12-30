import type { Metadata } from "next";
import { Pencil } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ScheduleForm } from "@/components/admin/schedule-form";
import { Badge } from "@/components/ui/badge";
import { getAllSchedules } from "@/lib/content";

export const metadata: Metadata = {
  title: "Jadwal Ibadah — Panel Pengurus",
};

export default async function AdminJadwalPage(props: PageProps<"/admin/jadwal">) {
  const searchParams = await props.searchParams;
  const editId = typeof searchParams.edit === "string" ? searchParams.edit : "";
  const schedules = await getAllSchedules();
  const editing = editId ? schedules.find((schedule) => schedule.id === editId) : undefined;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Jadwal ibadah"
        description="Atur jadwal ibadah rutin, doa bersama, dan kegiatan pelayanan."
        action={
          editing ? (
            <Link href="/admin/jadwal" className="btn btn-secondary btn-sm">
              Tambah jadwal baru
            </Link>
          ) : undefined
        }
      />

      <div>
        <h2 className="mb-3 font-display text-2xl">
          {editing ? `Edit: ${editing.title}` : "Tambah jadwal"}
        </h2>
        <ScheduleForm schedule={editing} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-line bg-cream/60 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              <tr>
                <th className="px-5 py-3">Kegiatan</th>
                <th className="px-5 py-3">Hari &amp; waktu</th>
                <th className="px-5 py-3">Lokasi</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {schedules.map((schedule) => (
                <tr key={schedule.id} className="transition-colors hover:bg-cream/40">
                  <td className="px-5 py-4">
                    <p className="font-medium">{schedule.title}</p>
                    {schedule.notes && (
                      <p className="mt-0.5 text-[11px] text-muted">{schedule.notes}</p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">
                    {schedule.day}, {schedule.time}
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{schedule.location}</td>
                  <td className="px-5 py-4">
                    <Badge tone={schedule.isActive ? "sage" : "muted"}>
                      {schedule.isActive ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Link
                        href={`/admin/jadwal?edit=${schedule.id}`}
                        className="btn btn-ghost btn-sm px-2"
                        aria-label={`Edit ${schedule.title}`}
                        title="Edit"
                      >
                        <Pencil className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
