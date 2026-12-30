import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getPastEvents, getUpcomingEvents } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Agenda kegiatan Gereja Emmanuel: ibadah, retreat, bakti sosial, dan pertemuan jemaat.",
};

export default async function AgendaPage() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Bertemu, bertumbuh, melayani"
        description="Catat tanggalnya dan mari bertemu, bertumbuh, dan melayani bersama keluarga besar Gereja Emmanuel."
        image="/images/church-3.jpg"
        imageAlt="Ruang ibadah Gereja Emmanuel"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="eyebrow">Agenda mendatang</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">Yang akan datang</h2>
            </div>
            <p className="text-xs text-muted">{upcoming.length} kegiatan</p>
          </div>

          {upcoming.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {upcoming.map((event, index) => (
                <Reveal key={event.id} delay={index * 60}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                title="Belum ada agenda mendatang"
                description="Pantau warta gereja untuk informasi kegiatan berikutnya."
                action={
                  <ButtonLink href="/warta" variant="secondary" size="sm">
                    Lihat warta
                  </ButtonLink>
                }
              />
            </div>
          )}

          {past.length > 0 && (
            <div className="mt-16">
              <div className="border-b border-line pb-5">
                <p className="eyebrow">Arsip</p>
                <h2 className="mt-3 font-display text-3xl">Kegiatan yang sudah berlalu</h2>
              </div>
              <div className="divide-y divide-line">
                {past.map((event) => (
                  <Link
                    key={event.id}
                    href={`/agenda/${event.slug}`}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {formatDate(event.startDate)}
                      </p>
                      <p className="mt-1 font-display text-xl transition-colors group-hover:text-sage-dark">
                        {event.title}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
