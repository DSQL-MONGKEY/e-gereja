import type { Metadata } from "next";
import { PostList } from "@/components/admin/post-list";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Warta — Panel Pengurus",
};

export default async function AdminWartaPage(props: PageProps<"/admin/warta">) {
  const searchParams = await props.searchParams;
  const status = typeof searchParams.status === "string" ? searchParams.status : "";
  const posts = await getAllPosts("warta");

  return <PostList posts={posts} type="warta" statusFilter={status} />;
}
