import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Quote,
  Sprout,
  Users,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSettings } from "@/lib/content";
import { getInitials } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali Gereja Emmanuel: cerita, visi, misi, nilai, dan orang-orang yang melayani bersama.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Kasih",
    description:
      "Kami ingin setiap orang merasa diterima, didengar, dan dikasihi tanpa syarat.",
  },
  {
    icon: Users,
    title: "Kebersamaan",
    description:
      "Iman bertumbuh dalam komunitas. Kami belajar berjalan bersama, bukan sendirian.",
  },
  {
    icon: BookOpen,
    title: "Firman",
    description:
      "Alkitab menjadi pegangan kami untuk mengenal Tuhan dan mengambil keputusan sehari-hari.",
  },
  {
    icon: Sprout,
    title: "Pertumbuhan",
    description:
      "Kami percaya setiap orang dipanggil untuk bertumbuh dan berbuah pada musimnya.",
  },
];

const leaders = [
  { name: "Pdt. Maria Lestari", role: "Pendeta" },
  { name: "Pnt. Daniel Wijaya", role: "Ketua Majelis" },
  { name: "Pnt. Ruth Halim", role: "Diakonia" },
  { name: "Pnt. Andreas Putra", role: "Pemuda dan Pemuridan" },
];

export default async function TentangPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Tentang kami"
        title="Rumah untuk bertumbuh bersama"
        description={settings.description}
        image="/images/church-exterior.jpg"
        imageAlt="Gedung Gereja Emmanuel"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Cerita kami"
              title="Dimulai dari kelompok kecil"
              description="Dari sebuah ruang keluarga hingga menjadi rumah bagi banyak orang."
            />
            <div className="mt-8 rounded-2xl border border-line bg-white p-6">
              <Quote className="size-7 text-sage/50" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl leading-[1.35] text-sage-dark">
                “Kami tidak sempurna, tetapi kami percaya kasih Tuhan mampu mempersatukan
                perbedaan.”
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Prose content={settings.about.story} />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Visi</p>
            <blockquote className="mt-5 font-display text-3xl leading-[1.2] sm:text-4xl">
              “{settings.about.vision}”
            </blockquote>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Misi</p>
            <ol className="mt-5 space-y-4">
              {settings.about.mission.map((item, index) => (
                <li key={item} className="flex gap-4 border-b border-line pb-4 last:border-0">
                  <span className="font-display text-xl text-sage">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-7 text-muted">{item}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Nilai kami"
              title="Yang kami pegang bersama"
              description="Empat nilai sederhana yang membentuk cara kami beribadah, melayani, dan hidup bersama."
            />
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 60}>
                <div className="h-full rounded-2xl border border-line bg-white p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    <value.icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand py-12 sm:py-16">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Tim pelayanan"
              title="Orang-orang di balik pelayanan"
              description="Nama dan struktur di bawah ini adalah placeholder untuk versi demo."
            />
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((leader, index) => (
              <Reveal key={leader.name} delay={index * 60}>
                <div className="flex items-center gap-4 rounded-2xl border border-line bg-paper/70 p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink font-display text-lg text-paper">
                    {getInitials(leader.name)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{leader.name}</p>
                    <p className="mt-0.5 text-xs text-muted">{leader.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-white p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="eyebrow">Mari bertemu</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                Ingin mengenal kami lebih dekat?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                Datang ke ibadah minggu atau hubungi sekretariat. Kami senang bisa menyapa Anda.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/jadwal-ibadah">
                Jadwal ibadah
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/kontak" variant="secondary">
                Hubungi kami
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
