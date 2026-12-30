import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { PostForm } from "@/components/admin/post-form";
import { getCategories, getPostById } from "@/lib/content";

export const metadata: Metadata = {
  title: "Edit Warta — Panel Pengurus",
};

export default async function EditWartaPage(props: PageProps<"/admin/warta/[id]">) {
  const { id } = await props.params;
  const [post, categories] = await Promise.all([getPostById(id), getCategories()]);

  if (!post || post.type !== "warta") notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Edit warta" description={post.title} />
      <PostForm post={post} type="warta" categories={categories} />
    </div>
  );
}
