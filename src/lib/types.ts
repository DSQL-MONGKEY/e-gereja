export type PostType = "warta" | "renungan";
export type ContentStatus = "draft" | "published" | "archived";

export interface Post {
  id: string;
  type: PostType;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  status: ContentStatus;
  isPinned: boolean;
  publishedAt: string;
  author: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  slug: string;
  description: string;
  startDate: string;
  endDate?: string;
  time: string;
  location: string;
  coverImage: string;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface ServiceSchedule {
  id: string;
  title: string;
  day: string;
  time: string;
  location: string;
  notes?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  eventDate: string;
  photos: GalleryPhoto[];
}

export interface Announcement {
  id: string;
  message: string;
  linkUrl?: string;
  linkLabel?: string;
  isActive: boolean;
  startsAt: string;
  endsAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SiteSettings {
  churchName: string;
  shortName: string;
  tagline: string;
  description: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeHours: string;
  mapEmbedUrl: string;
  social: {
    instagram: string;
    youtube: string;
    facebook: string;
  };
  donation: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    qrisNote: string;
    note: string;
  };
  about: {
    story: string;
    vision: string;
    mission: string[];
  };
}

export interface ContentData {
  settings: SiteSettings;
  posts: Post[];
  events: ChurchEvent[];
  schedules: ServiceSchedule[];
  albums: GalleryAlbum[];
  announcements: Announcement[];
  messages: ContactMessage[];
}
