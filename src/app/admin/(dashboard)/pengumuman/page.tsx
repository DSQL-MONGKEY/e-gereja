import type { Metadata } from "next";
import { Pencil } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { Badge } from "@/components/ui/badge";
import { getAllAnnouncements } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pengumuman — Panel Pengurus",
};

export default async function AdminPengumumanPage(
  props: PageProps<"/admin/pengumuman">,
) {
  const searchParams = await props.searchParams;
  const editId = typeof searchParams.edit === "string" ? searchParams.edit : "";
  const announcements = await getAllAnnouncements();
  const editing = editId
    ? announcements.find((announcement) => announcement.id === editId)
    : undefined;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Pengumuman"
        description="Tampilkan informasi penting di bagian atas website dengan masa aktif tertentu."
        action={
          editing ? (
            <Link href="/admin/pengumuman" className="btn btn-secondary btn-sm">
              Tambah pengumuman baru
            </Link>
          ) : undefined
        }
      />

      <div>
        <h2 className="mb-3 font-display text-2xl">
          {editing ? "Edit pengumuman" : "Tambah pengumuman"}
        </h2>
        <AnnouncementForm announcement={editing} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line bg-cream/60 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              <tr>
                <th className="px-5 py-3">Pesan</th>
                <th className="px-5 py-3">Masa aktif</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {announcements.map((announcement) => (
                <tr key={announcement.id} className="transition-colors hover:bg-cream/40">
                  <td className="max-w-[28rem] px-5 py-4">
                    <p className="line-clamp-2">{announcement.message}</p>
                    {announcement.linkUrl && (
                      <p className="mt-1 truncate font-mono text-[10px] text-muted">
                        {announcement.linkUrl}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">
                    {formatDate(announcement.startsAt)} – {formatDate(announcement.endsAt)}
                  </td>
                  <td className="px-5 py-4">
                    <Badge tone={announcement.isActive ? "sage" : "muted"}>
                      {announcement.isActive ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Link
                        href={`/admin/pengumuman?edit=${announcement.id}`}
                        className="btn btn-ghost btn-sm px-2"
                        aria-label="Edit pengumuman"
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
        {announcements.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-muted">
            Belum ada pengumuman. Tambahkan pengumuman pertama di atas.
          </p>
        )}
      </div>
    </div>
  );
}
