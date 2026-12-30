import { promises as fs } from "fs";
import path from "path";
import type {
  Announcement,
  ChurchEvent,
  ContentData,
  GalleryAlbum,
  Post,
  PostType,
  ServiceSchedule,
  SiteSettings,
} from "./types";
import { isAnnouncementActive, isUpcoming } from "./utils";

const dataPath = path.join(process.cwd(), "data", "content.json");

export async function readContent(): Promise<ContentData> {
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw) as ContentData;
}

export async function writeContent(data: ContentData): Promise<void> {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  const temporaryPath = `${dataPath}.tmp`;
  await fs.writeFile(temporaryPath, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(temporaryPath, dataPath);
}

export async function getSettings(): Promise<SiteSettings> {
  const content = await readContent();
  return content.settings;
}

export async function getPublishedPosts(type?: PostType): Promise<Post[]> {
  const content = await readContent();
  return content.posts
    .filter((post) => post.status === "published" && (!type || post.type === type))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getAllPosts(type?: PostType): Promise<Post[]> {
  const content = await readContent();
  return content.posts
    .filter((post) => !type || post.type === type)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getPinnedPost(): Promise<Post | null> {
  const posts = await getPublishedPosts("warta");
  return posts.find((post) => post.isPinned) ?? null;
}

export async function getPostBySlug(slug: string, type?: PostType): Promise<Post | null> {
  const content = await readContent();
  return (
    content.posts.find(
      (post) => post.slug === slug && post.status === "published" && (!type || post.type === type),
    ) ?? null
  );
}

export async function getPostById(id: string): Promise<Post | null> {
  const content = await readContent();
  return content.posts.find((post) => post.id === id) ?? null;
}

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const posts = await getPublishedPosts(post.type);
  const sameCategory = posts.filter((item) => item.id !== post.id && item.category === post.category);
  const others = posts.filter((item) => item.id !== post.id && item.category !== post.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export async function getCategories(): Promise<string[]> {
  const posts = await getPublishedPosts("warta");
  return [...new Set(posts.map((post) => post.category))].sort((a, b) => a.localeCompare(b));
}

export async function getUpcomingEvents(limit?: number): Promise<ChurchEvent[]> {
  const content = await readContent();
  const events = content.events
    .filter((event) => event.status === "published" && isUpcoming(event.endDate ?? event.startDate))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  return typeof limit === "number" ? events.slice(0, limit) : events;
}

export async function getPastEvents(): Promise<ChurchEvent[]> {
  const content = await readContent();
  return content.events
    .filter((event) => event.status === "published" && !isUpcoming(event.endDate ?? event.startDate))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export async function getAllEvents(): Promise<ChurchEvent[]> {
  const content = await readContent();
  return [...content.events].sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export async function getEventBySlug(slug: string): Promise<ChurchEvent | null> {
  const content = await readContent();
  return content.events.find((event) => event.slug === slug && event.status === "published") ?? null;
}

export async function getEventById(id: string): Promise<ChurchEvent | null> {
  const content = await readContent();
  return content.events.find((event) => event.id === id) ?? null;
}

export async function getSchedules(): Promise<ServiceSchedule[]> {
  const content = await readContent();
  return content.schedules
    .filter((schedule) => schedule.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getAllSchedules(): Promise<ServiceSchedule[]> {
  const content = await readContent();
  return [...content.schedules].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getAlbums(): Promise<GalleryAlbum[]> {
  const content = await readContent();
  return [...content.albums].sort((a, b) => b.eventDate.localeCompare(a.eventDate));
}

export async function getAlbumBySlug(slug: string): Promise<GalleryAlbum | null> {
  const content = await readContent();
  return content.albums.find((album) => album.slug === slug) ?? null;
}

export async function getAlbumById(id: string): Promise<GalleryAlbum | null> {
  const content = await readContent();
  return content.albums.find((album) => album.id === id) ?? null;
}

export async function getActiveAnnouncement(): Promise<Announcement | null> {
  const content = await readContent();
  return (
    content.announcements.find(
      (announcement) =>
        announcement.isActive && isAnnouncementActive(announcement.startsAt, announcement.endsAt),
    ) ?? null
  );
}

export async function getAllAnnouncements(): Promise<Announcement[]> {
  const content = await readContent();
  return [...content.announcements].sort((a, b) => b.startsAt.localeCompare(a.startsAt));
}

export async function getMessages() {
  const content = await readContent();
  return [...content.messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getUnreadMessageCount(): Promise<number> {
  const content = await readContent();
  return content.messages.filter((message) => !message.read).length;
}

export async function getDashboardStats() {
  const content = await readContent();
  const publishedWarta = content.posts.filter(
    (post) => post.type === "warta" && post.status === "published",
  ).length;
  const drafts = content.posts.filter((post) => post.status === "draft").length;
  const renungan = content.posts.filter(
    (post) => post.type === "renungan" && post.status === "published",
  ).length;
  const upcomingEvents = content.events.filter(
    (event) => event.status === "published" && isUpcoming(event.endDate ?? event.startDate),
  ).length;
  const photos = content.albums.reduce((total, album) => total + album.photos.length, 0);
  const unreadMessages = content.messages.filter((message) => !message.read).length;

  return {
    publishedWarta,
    drafts,
    renungan,
    upcomingEvents,
    photos,
    unreadMessages,
    albums: content.albums.length,
  };
}
