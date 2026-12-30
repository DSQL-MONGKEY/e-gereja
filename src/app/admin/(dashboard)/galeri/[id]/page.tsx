import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AlbumForm } from "@/components/admin/album-form";
import { getAlbumById } from "@/lib/content";

export const metadata: Metadata = {
  title: "Edit Album — Panel Pengurus",
};

export default async function EditAlbumPage(props: PageProps<"/admin/galeri/[id]">) {
  const { id } = await props.params;
  const album = await getAlbumById(id);

  if (!album) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Edit album" description={album.title} />
      <AlbumForm album={album} />
    </div>
  );
}
