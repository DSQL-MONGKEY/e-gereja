import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getActiveAnnouncement, getSchedules, getSettings } from "@/lib/content";

// Content lives in a local JSON file for the demo, so render at request time.
export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const [settings, schedules, announcement] = await Promise.all([
    getSettings(),
    getSchedules(),
    getActiveAnnouncement(),
  ]);

  const city = settings.city.split(",")[0]?.trim() || "Bandung";

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar announcement={announcement} />
      <SiteHeader churchName={settings.churchName} city={city} />
      <main id="konten" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} schedules={schedules} />
    </div>
  );
}
