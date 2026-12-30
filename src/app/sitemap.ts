import type { MetadataRoute } from "next";
import {
  getAlbums,
  getAllEvents,
  getPublishedPosts,
} from "@/lib/content";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [warta, renungan, events, albums] = await Promise.all([
    getPublishedPosts("warta"),
    getPublishedPosts("renungan"),
    getAllEvents(),
    getAlbums(),
  ]);

  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, priority: 1, changeFrequency: "weekly", lastModified: now },
    { url: `${baseUrl}/warta`, priority: 0.9, changeFrequency: "weekly", lastModified: now },
    { url: `${baseUrl}/agenda`, priority: 0.8, changeFrequency: "weekly", lastModified: now },
    { url: `${baseUrl}/renungan`, priority: 0.8, changeFrequency: "weekly", lastModified: now },
    {
      url: `${baseUrl}/jadwal-ibadah`,
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: now,
    },
    { url: `${baseUrl}/galeri`, priority: 0.6, changeFrequency: "monthly", lastModified: now },
    { url: `${baseUrl}/tentang`, priority: 0.6, changeFrequency: "yearly", lastModified: now },
    { url: `${baseUrl}/kontak`, priority: 0.6, changeFrequency: "yearly", lastModified: now },
    {
      url: `${baseUrl}/persembahan`,
      priority: 0.5,
      changeFrequency: "yearly",
      lastModified: now,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = [
    ...warta.map((post) => ({
      url: `${baseUrl}/warta/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...renungan.map((post) => ({
      url: `${baseUrl}/renungan/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const eventRoutes: MetadataRoute.Sitemap = events
    .filter((event) => event.status === "published")
    .map((event) => ({
      url: `${baseUrl}/agenda/${event.slug}`,
      lastModified: new Date(event.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const albumRoutes: MetadataRoute.Sitemap = albums.map((album) => ({
    url: `${baseUrl}/galeri/${album.slug}`,
    lastModified: new Date(album.eventDate),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...postRoutes, ...eventRoutes, ...albumRoutes];
}
