import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDetail } from "@/components/post-detail";
import { getPostBySlug, getRelatedPosts } from "@/lib/content";

export async function generateMetadata(
  props: PageProps<"/warta/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug, "warta");

  if (!post) return { title: "Warta tidak ditemukan" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: post.coverImage, alt: post.title }],
    },
  };
}

export default async function WartaDetailPage(props: PageProps<"/warta/[slug]">) {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug, "warta");

  if (!post) notFound();

  const related = await getRelatedPosts(post);

  return <PostDetail post={post} related={related} basePath="/warta" label="Warta" />;
}
