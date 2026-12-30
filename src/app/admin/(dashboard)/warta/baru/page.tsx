import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { PostForm } from "@/components/admin/post-form";
import { getCategories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tulis Warta — Panel Pengurus",
};

export default async function NewWartaPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Tulis warta"
        description="Bagikan kabar, pengumuman, atau cerita kegiatan kepada jemaat."
      />
      <PostForm type="warta" categories={categories} />
    </div>
  );
}
