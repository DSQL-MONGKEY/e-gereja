import type { Metadata } from "next";
import {
  ArrowUpRight,
  CalendarDays,
  FileText,
  Images,
  Mail,
  Newspaper,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { ButtonLink } from "@/components/ui/button-link";
import {
  getDashboardStats,
  getPublishedPosts,
  getUpcomingEvents,
} from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ringkasan — Panel Pengurus",
};

export default async function AdminDashboardPage() {
  const [stats, warta, events] = await Promise.all([
    getDashboardStats(),
    getPublishedPosts("warta"),
    getUpcomingEvents(3),
  ]);

  const recentWarta = warta.slice(0, 5);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Ringkasan"
        description="Selamat datang kembali. Berikut gambaran konten dan kegiatan gereja."
        action={
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/admin/warta/baru" size="sm">
              <Plus className="size-3.5" aria-hidden="true" />
              Tulis warta
            </ButtonLink>
            <ButtonLink href="/admin/agenda/baru" variant="secondary" size="sm">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              Tambah agenda
            </ButtonLink>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Warta terbit"
          value={stats.publishedWarta}
          hint="Tampil di website"
          icon={Newspaper}
          href="/admin/warta"
        />
        <StatCard
          label="Draft"
          value={stats.drafts}
          hint="Belum diterbitkan"
          icon={FileText}
          href="/admin/warta"
        />
        <StatCard
          label="Agenda mendatang"
          value={stats.upcomingEvents}
          hint="Kegiatan yang akan datang"
          icon={CalendarDays}
          href="/admin/agenda"
        />
        <StatCard
          label="Foto galeri"
          value={stats.photos}
          hint={`${stats.albums} album`}
          icon={Images}
          href="/admin/galeri"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-display text-xl">Warta terbaru</h2>
            <Link
              href="/admin/warta"
              className="text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              Lihat semua
            </Link>
          </div>

          {recentWarta.length > 0 ? (
            <div className="divide-y divide-line">
              {recentWarta.map((post) => (
                <Link
                  key={post.id}
                  href={`/admin/warta/${post.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-cream/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{post.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {post.category} · {formatDate(post.publishedAt)}
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-5 py-10 text-center text-sm text-muted">
              Belum ada warta. Mulai dengan menulis warta pertama.
            </p>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl">Agenda mendatang</h2>
              <Link
                href="/admin/agenda"
                className="text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                Semua
              </Link>
            </div>
            <div className="mt-4 space-y-4">
              {events.map((event) => (
                <Link
                  key={event.id}
                  href={`/admin/agenda/${event.id}`}
                  className="block border-b border-line pb-4 last:border-0 last:pb-0"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {formatDate(event.startDate)}
                  </p>
                  <p className="mt-1 text-sm font-medium">{event.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {event.time} · {event.location}
                  </p>
                </Link>
              ))}
              {events.length === 0 && (
                <p className="text-sm text-muted">Belum ada agenda mendatang.</p>
              )}
            </div>
            <ButtonLink
              href="/admin/agenda/baru"
              variant="secondary"
              size="sm"
              className="mt-5 w-full"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Tambah agenda
            </ButtonLink>
          </div>

          <div className="rounded-2xl border border-sage/20 bg-sage-soft p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-dark">
              Mode demo
            </p>
            <p className="mt-2 text-sm leading-6 text-sage-dark">
              Data disimpan di <code className="font-mono text-[12px]">data/content.json</code>.
              Perubahan langsung terlihat di website lokal.
            </p>
            <p className="mt-2 text-[11px] leading-5 text-sage-dark/70">
              Untuk produksi, sambungkan Supabase dan ganti login demo dengan Supabase Auth.
            </p>
            <Link
              href="/admin/pesan"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sage-dark"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {stats.unreadMessages} pesan belum dibaca
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
