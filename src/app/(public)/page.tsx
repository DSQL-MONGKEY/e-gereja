import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Quote,
} from "lucide-react";
import Link from "next/link";
import { AlbumCard } from "@/components/album-card";
import { EventRow } from "@/components/event-row";
import { PostCard } from "@/components/post-card";
import { ScheduleTable } from "@/components/schedule-table";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { MediaImage } from "@/components/ui/media-image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getAlbums,
  getPublishedPosts,
  getSchedules,
  getSettings,
  getUpcomingEvents,
} from "@/lib/content";
import { formatDateRange } from "@/lib/utils";

export default async function HomePage() {
  const [settings, warta, events, schedules, renungan, albums] = await Promise.all([
    getSettings(),
    getPublishedPosts("warta"),
    getUpcomingEvents(4),
    getSchedules(),
    getPublishedPosts("renungan"),
    getAlbums(),
  ]);

  const featured = warta.find((post) => post.isPinned) ?? warta[0] ?? null;
  const latest = warta.filter((post) => post.id !== featured?.id).slice(0, 4);
  const featuredEvent = events[0] ?? null;
  const otherEvents = events.slice(1, 4);
  const featuredRenungan = renungan[0] ?? null;
  const otherRenungan = renungan.slice(1, 4);
  const city = settings.city.split(",")[0]?.trim() || "Bandung";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: settings.churchName,
    description: settings.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: city,
      addressCountry: "ID",
    },
    telephone: settings.phone,
    email: settings.email,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    sameAs: Object.values(settings.social).filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <div className="container-page relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="animate-fade-up">
            <p className="eyebrow">
              {settings.churchName} · {city}
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-[3.15rem] leading-[0.98] sm:text-7xl lg:text-[5.2rem]">
              {settings.heroHeadline}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted">
              {settings.heroSubheadline}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/warta" size="lg">
                Baca warta terbaru
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/jadwal-ibadah" variant="secondary" size="lg">
                Jadwal ibadah
              </ButtonLink>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-5 border-t border-line pt-6 sm:grid-cols-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Ibadah Minggu
                </p>
                <p className="mt-1.5 font-display text-xl leading-none">07.00 · 09.30</p>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Doa Bersama
                </p>
                <p className="mt-1.5 font-display text-xl leading-none">Rabu, 19.00</p>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Lokasi
                </p>
                <p className="mt-1.5 font-display text-xl leading-none">{city}</p>
              </div>
            </div>
          </div>

          <div className="relative mb-8 lg:mb-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-cream sm:aspect-[4/5]">
              <MediaImage
                src={settings.heroImage}
                alt={`Interior ${settings.churchName}`}
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <div className="absolute right-4 top-4">
                <Badge tone="dark">Terbuka untuk semua</Badge>
              </div>
            </div>
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-line bg-paper/95 p-4 shadow-soft backdrop-blur sm:left-6 sm:right-auto sm:max-w-[17rem]">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                  <CalendarDays className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Ibadah Minggu
                  </p>
                  <p className="mt-0.5 font-display text-lg leading-none">07.00 &amp; 09.30 WIB</p>
                  <p className="mt-1 text-[10px] text-muted">Aula Utama · {city}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Warta terbaru"
              title="Kabar dari komunitas kami"
              description="Ikuti kegiatan, pelayanan, dan cerita terbaru dari Gereja Emmanuel."
              action={
                <ButtonLink href="/warta" variant="secondary" size="sm">
                  Lihat semua warta
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featured && (
              <Reveal className="lg:col-span-2">
                <PostCard post={featured} variant="featured" />
              </Reveal>
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {latest.map((post, index) => (
                <Reveal key={post.id} delay={index * 80}>
                  <PostCard post={post} variant="compact" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-16 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Agenda"
              title="Yang akan datang"
              description="Catat tanggalnya dan mari bertemu, bertumbuh, dan melayani bersama."
              action={
                <ButtonLink href="/agenda" variant="secondary" size="sm">
                  Semua agenda
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            {featuredEvent && (
              <Reveal>
                <Link
                  href={`/agenda/${featuredEvent.slug}`}
                  className="group relative block h-full min-h-[22rem] overflow-hidden rounded-2xl border border-line bg-ink"
                >
                  <MediaImage
                    src={featuredEvent.coverImage}
                    alt={featuredEvent.title}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="opacity-80 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-paper sm:p-8">
                    <Badge tone="dark">Agenda utama</Badge>
                    <h3 className="mt-3 font-display text-3xl leading-[1.1] sm:text-4xl">
                      {featuredEvent.title}
                    </h3>
                    <p className="mt-3 text-sm text-paper/70">
                      {formatDateRange(featuredEvent.startDate, featuredEvent.endDate)} ·{" "}
                      {featuredEvent.time}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-paper/60">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {featuredEvent.location}
                    </p>
                  </div>
                </Link>
              </Reveal>
            )}

            <Reveal delay={100}>
              <div className="flex h-full flex-col justify-between">
                <div>
                  {otherEvents.map((event) => (
                    <EventRow key={event.id} event={event} />
                  ))}
                </div>
                <ButtonLink href="/agenda" variant="ghost" className="mt-4 self-start px-0">
                  Lihat semua agenda
                  <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Jadwal ibadah"
              title="Bertemu Tuhan bersama"
              description="Ibadah mingguan, doa bersama, dan pembinaan iman. Semua terbuka untuk Anda."
              action={
                <ButtonLink href="/jadwal-ibadah" variant="secondary" size="sm">
                  Detail jadwal
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </ButtonLink>
              }
            />
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-cream">
              <MediaImage
                src="/images/church-3.jpg"
                alt="Ruang ibadah Gereja Emmanuel"
                sizes="(max-width: 1024px) 100vw, 35vw"
              />
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-muted">
              <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Jadwal khusus dan hari raya diumumkan melalui warta dan agenda gereja.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ScheduleTable schedules={schedules} />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-sage-soft py-16 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Renungan"
              title="Jeda untuk jiwa"
              description="Bacaan singkat untuk menemani perjalanan iman Anda di tengah ritme yang sibuk."
              action={
                <ButtonLink href="/renungan" variant="secondary" size="sm">
                  Semua renungan
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </ButtonLink>
              }
            />
          </Reveal>

          {featuredRenungan && (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-sage/15 bg-paper/60 p-7 sm:p-10">
                  <div>
                    <Quote className="size-8 text-sage/60" aria-hidden="true" />
                    <blockquote className="mt-6 font-display text-2xl leading-[1.25] sm:text-4xl">
                      “{featuredRenungan.excerpt}”
                    </blockquote>
                  </div>
                  <div className="mt-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-dark">
                      {featuredRenungan.author}
                    </p>
                    <h3 className="mt-2 font-display text-2xl">{featuredRenungan.title}</h3>
                    <Link
                      href={`/renungan/${featuredRenungan.slug}`}
                      className="link-underline mt-4"
                    >
                      Baca renungan
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <div className="grid gap-4">
                {otherRenungan.map((post, index) => (
                  <Reveal key={post.id} delay={index * 80}>
                    <PostCard post={post} variant="compact" />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Galeri"
              title="Potret kebersamaan"
              description="Momen-momen kecil yang mengingatkan kita bahwa iman bertumbuh dalam kebersamaan."
              action={
                <ButtonLink href="/galeri" variant="secondary" size="sm">
                  Lihat galeri
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {albums.slice(0, 4).map((album, index) => (
              <Reveal key={album.id} delay={index * 70}>
                <AlbumCard album={album} priority />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand">
        <div className="container-page py-16 text-center sm:py-24">
          <Reveal>
            <div className="flex justify-center">
              <p className="eyebrow">Kami percaya</p>
            </div>
            <blockquote className="mx-auto mt-6 max-w-4xl font-display text-3xl leading-[1.15] sm:text-5xl lg:text-6xl">
              “Gereja bukan tentang bangunan, tetapi tentang orang-orang yang saling menerima dan
              bertumbuh bersama.”
            </blockquote>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-muted">
              Kami ingin Gereja Emmanuel menjadi rumah yang aman bagi setiap orang — tempat untuk
              berhenti, bertanya, dan menemukan kasih Tuhan.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/tentang">Kenali kami</ButtonLink>
              <ButtonLink href="/kontak" variant="secondary">
                Hubungi kami
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
