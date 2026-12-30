import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AlbumForm } from "@/components/admin/album-form";

export const metadata: Metadata = {
  title: "Buat Album — Panel Pengurus",
};

export default function NewAlbumPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Buat album"
        description="Kumpulkan foto kegiatan dalam satu album yang rapi."
      />
      <AlbumForm />
    </div>
  );
}
