"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "./auth";
import { readContent, writeContent } from "./content";
import type {
  Announcement,
  ChurchEvent,
  ContentStatus,
  GalleryPhoto,
  Post,
  PostType,
  ServiceSchedule,
} from "./types";
import { slugify } from "./utils";

function stringValue(formData: FormData, key: string, fallback = "") {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : fallback;
}

function optionalString(formData: FormData, key: string) {
  const value = stringValue(formData, key);
  return value || undefined;
}

function booleanValue(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function numberValue(formData: FormData, key: string, fallback: number) {
  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : fallback;
}

function nowIso() {
  return new Date().toISOString();
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function uniqueSlug(
  items: { id: string; slug: string }[],
  base: string,
  currentId?: string,
) {
  const cleanBase = base || "tanpa-judul";
  let candidate = cleanBase;
  let counter = 2;
  while (items.some((item) => item.slug === candidate && item.id !== currentId)) {
    candidate = `${cleanBase}-${counter}`;
    counter += 1;
  }
  return candidate;
}

function refreshPublicPages() {
  revalidatePath("/", "layout");
}

export async function savePostAction(formData: FormData) {
  await requireSession();
  const content = await readContent();
  const id = stringValue(formData, "id");
  const existing = id ? content.posts.find((post) => post.id === id) : undefined;
  const type: PostType = stringValue(formData, "type") === "renungan" ? "renungan" : "warta";
  const title = stringValue(formData, "title");
  if (!title) throw new Error("Judul wajib diisi.");

  const intent = stringValue(formData, "intent", "save");
  const statusValue = stringValue(formData, "status", existing?.status ?? "draft");
  const status: ContentStatus =
    intent === "publish"
      ? "published"
      : statusValue === "published" || statusValue === "archived"
        ? statusValue
        : "draft";

  const slug = uniqueSlug(
    content.posts,
    stringValue(formData, "slug") || slugify(title),
    existing?.id,
  );

  const post: Post = {
    id: existing?.id ?? randomUUID(),
    type,
    title,
    slug,
    excerpt: stringValue(formData, "excerpt"),
    content: stringValue(formData, "content"),
    coverImage: stringValue(formData, "coverImage", "/images/church-interior.jpg"),
    category: stringValue(formData, "category", type === "renungan" ? "Renungan" : "Umum"),
    status,
    isPinned: booleanValue(formData, "isPinned"),
    publishedAt: stringValue(formData, "publishedAt") || existing?.publishedAt || todayIso(),
    author: stringValue(formData, "author", "Sekretariat Gereja"),
    pdfUrl: optionalString(formData, "pdfUrl"),
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };

  if (existing) {
    content.posts = content.posts.map((item) => (item.id === existing.id ? post : item));
  } else {
    content.posts.unshift(post);
  }

  if (post.isPinned) {
    content.posts = content.posts.map((item) =>
      item.id !== post.id && item.type === post.type ? { ...item, isPinned: false } : item,
    );
  }

  await writeContent(content);
  refreshPublicPages();
  redirect(type === "renungan" ? "/admin/renungan" : "/admin/warta");
}

export async function deletePostAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const returnTo = stringValue(formData, "returnTo", "/admin/warta");
  const content = await readContent();
  content.posts = content.posts.filter((post) => post.id !== id);
  await writeContent(content);
  refreshPublicPages();
  redirect(returnTo);
}

export async function togglePostStatusAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const returnTo = stringValue(formData, "returnTo", "/admin/warta");
  const content = await readContent();
  content.posts = content.posts.map((post) =>
    post.id === id
      ? {
          ...post,
          status: post.status === "published" ? "draft" : "published",
          updatedAt: nowIso(),
        }
      : post,
  );
  await writeContent(content);
  refreshPublicPages();
  redirect(returnTo);
}

export async function saveEventAction(formData: FormData) {
  await requireSession();
  const content = await readContent();
  const id = stringValue(formData, "id");
  const existing = id ? content.events.find((event) => event.id === id) : undefined;
  const title = stringValue(formData, "title");
  const startDate = stringValue(formData, "startDate");
  if (!title) throw new Error("Judul agenda wajib diisi.");
  if (!startDate) throw new Error("Tanggal mulai wajib diisi.");

  const intent = stringValue(formData, "intent", "save");
  const statusValue = stringValue(formData, "status", existing?.status ?? "draft");
  const status: "draft" | "published" =
    intent === "publish" || statusValue === "published" ? "published" : "draft";

  const event: ChurchEvent = {
    id: existing?.id ?? randomUUID(),
    title,
    slug: uniqueSlug(
      content.events,
      stringValue(formData, "slug") || slugify(title),
      existing?.id,
    ),
    description: stringValue(formData, "description"),
    startDate,
    endDate: optionalString(formData, "endDate"),
    time: stringValue(formData, "time", "Sepanjang hari"),
    location: stringValue(formData, "location"),
    coverImage: stringValue(formData, "coverImage", "/images/church-interior.jpg"),
    status,
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };

  if (existing) {
    content.events = content.events.map((item) => (item.id === existing.id ? event : item));
  } else {
    content.events.unshift(event);
  }

  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/agenda");
}

export async function deleteEventAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const content = await readContent();
  content.events = content.events.filter((event) => event.id !== id);
  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/agenda");
}

export async function saveScheduleAction(formData: FormData) {
  await requireSession();
  const content = await readContent();
  const id = stringValue(formData, "id");
  const existing = id ? content.schedules.find((schedule) => schedule.id === id) : undefined;
  const title = stringValue(formData, "title");
  if (!title) throw new Error("Nama jadwal wajib diisi.");

  const schedule: ServiceSchedule = {
    id: existing?.id ?? randomUUID(),
    title,
    day: stringValue(formData, "day", "Minggu"),
    time: stringValue(formData, "time"),
    location: stringValue(formData, "location"),
    notes: optionalString(formData, "notes"),
    sortOrder: numberValue(formData, "sortOrder", content.schedules.length + 1),
    isActive: booleanValue(formData, "isActive"),
  };

  if (existing) {
    content.schedules = content.schedules.map((item) =>
      item.id === existing.id ? schedule : item,
    );
  } else {
    content.schedules.push(schedule);
  }

  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/jadwal");
}

export async function deleteScheduleAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const content = await readContent();
  content.schedules = content.schedules.filter((schedule) => schedule.id !== id);
  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/jadwal");
}

function parsePhotos(value: string, fallback: GalleryPhoto[]): GalleryPhoto[] {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return fallback;
    return parsed
      .filter(
        (item): item is { id?: unknown; src?: unknown; caption?: unknown } =>
          typeof item === "object" && item !== null,
      )
      .map((item) => ({
        id: typeof item.id === "string" && item.id ? item.id : randomUUID(),
        src: typeof item.src === "string" && item.src ? item.src : "/images/church-interior.jpg",
        caption: typeof item.caption === "string" ? item.caption : "",
      }));
  } catch {
    return fallback;
  }
}

export async function saveAlbumAction(formData: FormData) {
  await requireSession();
  const content = await readContent();
  const id = stringValue(formData, "id");
  const existing = id ? content.albums.find((album) => album.id === id) : undefined;
  const title = stringValue(formData, "title");
  if (!title) throw new Error("Judul album wajib diisi.");

  const album = {
    id: existing?.id ?? randomUUID(),
    title,
    slug: uniqueSlug(
      content.albums,
      stringValue(formData, "slug") || slugify(title),
      existing?.id,
    ),
    description: stringValue(formData, "description"),
    coverImage: stringValue(formData, "coverImage", "/images/church-interior.jpg"),
    eventDate: stringValue(formData, "eventDate") || todayIso(),
    photos: parsePhotos(stringValue(formData, "photos"), existing?.photos ?? []),
  };

  if (existing) {
    content.albums = content.albums.map((item) => (item.id === existing.id ? album : item));
  } else {
    content.albums.unshift(album);
  }

  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/galeri");
}

export async function deleteAlbumAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const content = await readContent();
  content.albums = content.albums.filter((album) => album.id !== id);
  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/galeri");
}

export async function saveAnnouncementAction(formData: FormData) {
  await requireSession();
  const content = await readContent();
  const id = stringValue(formData, "id");
  const existing = id ? content.announcements.find((item) => item.id === id) : undefined;
  const message = stringValue(formData, "message");
  if (!message) throw new Error("Isi pengumuman wajib diisi.");

  const announcement: Announcement = {
    id: existing?.id ?? randomUUID(),
    message,
    linkUrl: optionalString(formData, "linkUrl"),
    linkLabel: optionalString(formData, "linkLabel"),
    isActive: booleanValue(formData, "isActive"),
    startsAt: stringValue(formData, "startsAt") || todayIso(),
    endsAt: stringValue(formData, "endsAt") || todayIso(),
  };

  if (existing) {
    content.announcements = content.announcements.map((item) =>
      item.id === existing.id ? announcement : item,
    );
  } else {
    content.announcements.unshift(announcement);
  }

  if (announcement.isActive) {
    content.announcements = content.announcements.map((item) =>
      item.id !== announcement.id ? { ...item, isActive: false } : item,
    );
  }

  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/pengumuman");
}

export async function deleteAnnouncementAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const content = await readContent();
  content.announcements = content.announcements.filter((item) => item.id !== id);
  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/pengumuman");
}

export async function saveSettingsAction(formData: FormData) {
  await requireSession();
  const content = await readContent();
  const mission = stringValue(formData, "mission")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  content.settings = {
    ...content.settings,
    churchName: stringValue(formData, "churchName", content.settings.churchName),
    shortName: stringValue(formData, "shortName", content.settings.shortName),
    tagline: stringValue(formData, "tagline", content.settings.tagline),
    description: stringValue(formData, "description", content.settings.description),
    heroHeadline: stringValue(formData, "heroHeadline", content.settings.heroHeadline),
    heroSubheadline: stringValue(
      formData,
      "heroSubheadline",
      content.settings.heroSubheadline,
    ),
    heroImage: stringValue(formData, "heroImage", content.settings.heroImage),
    address: stringValue(formData, "address", content.settings.address),
    city: stringValue(formData, "city", content.settings.city),
    phone: stringValue(formData, "phone", content.settings.phone),
    whatsapp: stringValue(formData, "whatsapp", content.settings.whatsapp),
    email: stringValue(formData, "email", content.settings.email),
    officeHours: stringValue(formData, "officeHours", content.settings.officeHours),
    mapEmbedUrl: stringValue(formData, "mapEmbedUrl", content.settings.mapEmbedUrl),
    social: {
      instagram: stringValue(formData, "instagram", content.settings.social.instagram),
      youtube: stringValue(formData, "youtube", content.settings.social.youtube),
      facebook: stringValue(formData, "facebook", content.settings.social.facebook),
    },
    donation: {
      bankName: stringValue(formData, "bankName", content.settings.donation.bankName),
      accountNumber: stringValue(
        formData,
        "accountNumber",
        content.settings.donation.accountNumber,
      ),
      accountName: stringValue(
        formData,
        "accountName",
        content.settings.donation.accountName,
      ),
      qrisNote: stringValue(formData, "qrisNote", content.settings.donation.qrisNote),
      note: stringValue(formData, "donationNote", content.settings.donation.note),
    },
    about: {
      story: stringValue(formData, "story", content.settings.about.story),
      vision: stringValue(formData, "vision", content.settings.about.vision),
      mission,
    },
  };

  await writeContent(content);
  refreshPublicPages();
  redirect("/admin/pengaturan?saved=1");
}

export interface ContactFormState {
  success?: boolean;
  error?: string;
}

export async function sendMessageAction(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const honeypot = stringValue(formData, "website");
  if (honeypot) return { success: true };

  const name = stringValue(formData, "name");
  const email = stringValue(formData, "email");
  const message = stringValue(formData, "message");

  if (!name || !email || !message) {
    return { error: "Mohon lengkapi nama, email, dan pesan Anda." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Alamat email belum valid." };
  }

  const content = await readContent();
  content.messages.unshift({
    id: randomUUID(),
    name,
    email,
    message,
    createdAt: nowIso(),
    read: false,
  });
  await writeContent(content);
  revalidatePath("/admin/pesan");

  return { success: true };
}

export async function markMessageReadAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const content = await readContent();
  content.messages = content.messages.map((message) =>
    message.id === id ? { ...message, read: true } : message,
  );
  await writeContent(content);
  revalidatePath("/admin/pesan");
  redirect("/admin/pesan");
}

export async function deleteMessageAction(formData: FormData) {
  await requireSession();
  const id = stringValue(formData, "id");
  const content = await readContent();
  content.messages = content.messages.filter((message) => message.id !== id);
  await writeContent(content);
  revalidatePath("/admin/pesan");
  redirect("/admin/pesan");
}
