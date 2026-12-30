import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SettingsForm } from "@/components/admin/settings-form";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pengaturan — Panel Pengurus",
};

export default async function AdminPengaturanPage(
  props: PageProps<"/admin/pengaturan">,
) {
  const searchParams = await props.searchParams;
  const saved = searchParams.saved === "1";
  const settings = await getSettings();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Pengaturan"
        description="Kelola identitas gereja, kontak, media sosial, persembahan, dan konten halaman tentang."
      />

      {saved && (
        <div className="flex items-center gap-3 rounded-2xl border border-sage/20 bg-sage-soft px-5 py-4 text-sm text-sage-dark">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          Pengaturan berhasil disimpan.
        </div>
      )}

      <SettingsForm settings={settings} />
    </div>
  );
}
