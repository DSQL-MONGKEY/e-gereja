import type { Metadata } from "next";
import { PostList } from "@/components/admin/post-list";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Renungan — Panel Pengurus",
};

export default async function AdminRenunganPage(props: PageProps<"/admin/renungan">) {
  const searchParams = await props.searchParams;
  const status = typeof searchParams.status === "string" ? searchParams.status : "";
  const posts = await getAllPosts("renungan");

  return <PostList posts={posts} type="renungan" statusFilter={status} />;
}
