import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { PostForm } from "@/components/admin/post-form";
import { getCategories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tulis Renungan — Panel Pengurus",
};

export default async function NewRenunganPage() {
  const categories = ["Renungan", ...(await getCategories())];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Tulis renungan"
        description="Bagikan refleksi singkat untuk menemani perjalanan iman jemaat."
      />
      <PostForm type="renungan" categories={categories} />
    </div>
  );
}
