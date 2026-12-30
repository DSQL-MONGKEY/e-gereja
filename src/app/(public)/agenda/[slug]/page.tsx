import { addDays, format, parseISO } from "date-fns";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventRow } from "@/components/event-row";
import { ShareButtons } from "@/components/share-buttons";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { getEventBySlug, getUpcomingEvents } from "@/lib/content";
import { formatDate, formatDateRange } from "@/lib/utils";

export async function generateMetadata(
  props: PageProps<"/agenda/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const event = await getEventBySlug(slug);

  if (!event) return { title: "Agenda tidak ditemukan" };

  return {
    title: event.title,
    description: event.description,
    openGraph: {
      type: "article",
      title: event.title,
      description: event.description,
      images: [{ url: event.coverImage, alt: event.title }],
    },
  };
}

function googleCalendarUrl(event: {
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: string;
}) {
  const start = format(parseISO(event.startDate), "yyyyMMdd");
  const end = format(
    addDays(parseISO(event.endDate ?? event.startDate), 1),
    "yyyyMMdd",
  );
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location: event.location,
    ctz: "Asia/Jakarta",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default async function AgendaDetailPage(props: PageProps<"/agenda/[slug]">) {
  const { slug } = await props.params;
  const event = await getEventBySlug(slug);

  if (!event) notFound();

  const upcoming = await getUpcomingEvents(5);
  const otherEvents = upcoming.filter((item) => item.id !== event.id).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title={event.title}
        description={event.description}
        image={event.coverImage}
        imageAlt={event.title}
        top={
          <Breadcrumbs
            items={[
              { label: "Beranda", href: "/" },
              { label: "Agenda", href: "/agenda" },
              { label: event.title },
            ]}
          />
        }
      />

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <div>
            <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="sand">
                  {event.endDate ? "Beberapa hari" : "Agenda"}
                </Badge>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  {formatDateRange(event.startDate, event.endDate)}
                </span>
              </div>

              <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
                <div className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Waktu
                    </p>
                    <p className="mt-1 text-sm font-medium">{event.time}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Lokasi
                    </p>
                    <p className="mt-1 text-sm font-medium">{event.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                <ButtonLink
                  href={googleCalendarUrl(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <CalendarPlus className="size-3.5" aria-hidden="true" />
                  Tambah ke Google Calendar
                </ButtonLink>
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Bagikan agenda
              </p>
              <ShareButtons title={event.title} />
            </div>
          </div>

          <aside>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Butuh informasi?
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Informasi lebih lanjut dapat ditanyakan ke sekretariat gereja melalui halaman
                kontak.
              </p>
              <ButtonLink href="/kontak" variant="secondary" size="sm" className="mt-4 w-full">
                Hubungi sekretariat
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {otherEvents.length > 0 && (
        <section className="border-t border-line bg-cream py-12 sm:py-16">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="eyebrow">Agenda lain</p>
                <h2 className="mt-3 font-display text-3xl">Yang akan datang</h2>
              </div>
              <ButtonLink href="/agenda" variant="secondary" size="sm">
                Semua agenda
              </ButtonLink>
            </div>
            <div>
              {otherEvents.map((item) => (
                <EventRow key={item.id} event={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container-page py-8">
        <p className="text-xs text-muted">
          Terakhir diperbarui: {formatDate(event.updatedAt.slice(0, 10))}
        </p>
      </div>
    </>
  );
}
