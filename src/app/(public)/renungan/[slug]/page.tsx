import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDetail } from "@/components/post-detail";
import { getPostBySlug, getRelatedPosts } from "@/lib/content";

export async function generateMetadata(
  props: PageProps<"/renungan/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug, "renungan");

  if (!post) return { title: "Renungan tidak ditemukan" };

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

export default async function RenunganDetailPage(props: PageProps<"/renungan/[slug]">) {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug, "renungan");

  if (!post) notFound();

  const related = await getRelatedPosts(post);

  return <PostDetail post={post} related={related} basePath="/renungan" label="Renungan" />;
}
