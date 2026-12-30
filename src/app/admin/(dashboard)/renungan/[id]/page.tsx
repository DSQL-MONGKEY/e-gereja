import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { PostForm } from "@/components/admin/post-form";
import { getCategories, getPostById } from "@/lib/content";

export const metadata: Metadata = {
  title: "Edit Renungan — Panel Pengurus",
};

export default async function EditRenunganPage(props: PageProps<"/admin/renungan/[id]">) {
  const { id } = await props.params;
  const [post, categories] = await Promise.all([getPostById(id), getCategories()]);

  if (!post || post.type !== "renungan") notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Edit renungan" description={post.title} />
      <PostForm
        post={post}
        type="renungan"
        categories={["Renungan", ...categories]}
      />
    </div>
  );
}
