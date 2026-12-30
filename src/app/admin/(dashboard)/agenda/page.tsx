import type { Metadata } from "next";
import { ExternalLink, Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { getAllEvents } from "@/lib/content";
import { formatDateRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Agenda — Panel Pengurus",
};

export default async function AdminAgendaPage() {
  const events = await getAllEvents();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Agenda"
        description="Kelola kegiatan, ibadah khusus, dan acara jemaat."
        action={
          <ButtonLink href="/admin/agenda/baru" size="sm">
            <Plus className="size-3.5" aria-hidden="true" />
            Tambah agenda
          </ButtonLink>
        }
      />

      {events.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                <tr>
                  <th className="px-5 py-3">Agenda</th>
                  <th className="px-5 py-3">Tanggal</th>
                  <th className="px-5 py-3">Lokasi</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {events.map((event) => (
                  <tr key={event.id} className="transition-colors hover:bg-cream/40">
                    <td className="max-w-[22rem] px-5 py-4">
                      <Link
                        href={`/admin/agenda/${event.id}`}
                        className="block truncate font-medium transition-colors hover:text-sage-dark"
                      >
                        {event.title}
                      </Link>
                      <p className="mt-0.5 truncate font-mono text-[10px] text-muted">
                        /{event.slug}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">
                      {formatDateRange(event.startDate, event.endDate)}
                      <br />
                      {event.time}
                    </td>
                    <td className="max-w-[14rem] truncate px-5 py-4 text-xs text-muted">
                      {event.location}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={event.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/agenda/${event.id}`}
                          className="btn btn-ghost btn-sm px-2"
                          aria-label={`Edit ${event.title}`}
                          title="Edit"
                        >
                          <Pencil className="size-3.5" aria-hidden="true" />
                        </Link>
                        {event.status === "published" && (
                          <Link
                            href={`/agenda/${event.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm px-2"
                            aria-label={`Lihat ${event.title}`}
                            title="Lihat di website"
                          >
                            <ExternalLink className="size-3.5" aria-hidden="true" />
                          </Link>
                        )}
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
          title="Belum ada agenda"
          description="Tambahkan kegiatan pertama agar jemaat tahu apa yang akan datang."
          action={
            <ButtonLink href="/admin/agenda/baru" size="sm">
              <Plus className="size-3.5" aria-hidden="true" />
              Tambah agenda
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
