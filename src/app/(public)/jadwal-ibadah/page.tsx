import type { Metadata } from "next";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { EventRow } from "@/components/event-row";
import { ScheduleTable } from "@/components/schedule-table";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getSchedules, getSettings, getUpcomingEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Jadwal Ibadah",
  description:
    "Jadwal ibadah mingguan, doa bersama, Sekolah Minggu, dan kegiatan pelayanan Gereja Emmanuel.",
};

export default async function JadwalIbadahPage() {
  const [schedules, events, settings] = await Promise.all([
    getSchedules(),
    getUpcomingEvents(3),
    getSettings(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Jadwal ibadah"
        title="Bertemu Tuhan bersama"
        description="Ibadah mingguan, doa bersama, dan pembinaan iman. Tidak perlu datang dengan sempurna — datanglah apa adanya."
        image="/images/church-3.jpg"
        imageAlt="Ruang ibadah Gereja Emmanuel"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="eyebrow">Jadwal rutin</p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">Setiap minggu</h2>
              </div>
              <p className="text-xs text-muted">Waktu Indonesia Barat (WIB)</p>
            </div>
            <div className="mt-6">
              <ScheduleTable schedules={schedules} />
            </div>

            {events.length > 0 && (
              <div className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="eyebrow">Jadwal khusus</p>
                    <h2 className="mt-3 font-display text-3xl">Ibadah dan acara mendatang</h2>
                  </div>
                  <ButtonLink href="/agenda" variant="secondary" size="sm">
                    Semua agenda
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </ButtonLink>
                </div>
                <div>
                  {events.map((event) => (
                    <EventRow key={event.id} event={event} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Datang pertama kali?
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight">
                Kami senang menyambut Anda.
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Tidak perlu merasa canggung. Datang saja, duduk di mana pun Anda nyaman, dan
                sapa tim penyambut di pintu masuk bila membutuhkan bantuan.
              </p>
              <div className="mt-5 space-y-3 border-t border-line pt-5 text-xs text-muted">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {settings.address}, {settings.city}
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {settings.officeHours}
                </p>
                <p className="flex items-start gap-2">
                  <Phone className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {settings.phone}
                </p>
              </div>
              <ButtonLink href="/kontak" variant="secondary" size="sm" className="mt-5 w-full">
                Hubungi sekretariat
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
