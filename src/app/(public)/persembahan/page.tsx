import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Persembahan",
  description:
    "Informasi persembahan dan donasi Gereja Emmanuel. Setiap pemberian dikelola dengan transparan untuk pelayanan dan diakonia.",
};

function QrisPlaceholder() {
  return (
    <div className="mx-auto w-full max-w-[13rem] rounded-2xl border border-line bg-white p-4">
      <svg viewBox="0 0 200 200" className="size-full" role="img" aria-label="Contoh kode QRIS">
        <defs>
          <pattern id="qris-pattern" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#171714" />
            <rect x="6" y="6" width="6" height="6" fill="#171714" opacity="0.14" />
          </pattern>
        </defs>
        <rect x="12" y="12" width="176" height="176" fill="url(#qris-pattern)" />
        <g fill="#171714">
          <rect x="12" y="12" width="54" height="54" />
          <rect x="134" y="12" width="54" height="54" />
          <rect x="12" y="134" width="54" height="54" />
        </g>
        <g fill="white">
          <rect x="22" y="22" width="34" height="34" />
          <rect x="144" y="22" width="34" height="34" />
          <rect x="22" y="144" width="34" height="34" />
        </g>
        <g fill="#171714">
          <rect x="32" y="32" width="14" height="14" />
          <rect x="154" y="32" width="14" height="14" />
          <rect x="32" y="154" width="14" height="14" />
        </g>
        <rect x="76" y="76" width="48" height="48" rx="6" fill="white" />
        <text
          x="100"
          y="106"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#171714"
          fontFamily="sans-serif"
        >
          QRIS
        </text>
      </svg>
    </div>
  );
}

const notes = [
  {
    icon: ShieldCheck,
    title: "Transparan",
    description:
      "Laporan penerimaan dan penggunaan persembahan disampaikan setiap bulan kepada jemaat.",
  },
  {
    icon: HeartHandshake,
    title: "Untuk pelayanan",
    description:
      "Persembahan mendukung ibadah, pembinaan jemaat, diakonia, dan kegiatan sosial gereja.",
  },
  {
    icon: BookOpen,
    title: "Dengan sukacita",
    description:
      "Memberi adalah respons atas kasih Tuhan. Tidak ada paksaan, hanya kerelaan hati.",
  },
];

export default async function PersembahanPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Persembahan"
        title="Berbagi kasih"
        description="Persembahan Anda menjadi bagian dari pelayanan, pembinaan, dan kasih yang nyata bagi sesama."
        image="/images/community.jpg"
        imageAlt="Kebersamaan jemaat Gereja Emmanuel"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-sage-soft text-sage-dark">
                <Landmark className="size-4" aria-hidden="true" />
              </span>
              <p className="eyebrow">Transfer bank</p>
            </div>

            <div className="mt-7 rounded-2xl border border-line bg-paper p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                {settings.donation.bankName}
              </p>
              <p className="mt-2 break-all font-display text-3xl tracking-[0.04em] sm:text-4xl">
                {settings.donation.accountNumber}
              </p>
              <p className="mt-2 text-sm text-muted">
                a.n. {settings.donation.accountName}
              </p>
              <div className="mt-5">
                <CopyButton value={settings.donation.accountNumber} label="Salin nomor rekening" />
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted">{settings.donation.note}</p>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 text-center sm:p-8">
            <p className="eyebrow justify-center">QRIS</p>
            <div className="mt-6">
              <QrisPlaceholder />
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">{settings.donation.qrisNote}</p>
            <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-[11px] leading-5 text-muted">
              Mode demo: gambar di atas adalah placeholder. Ganti dengan kode QRIS resmi gereja
              sebelum dipublikasikan.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Cara kami mengelola</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Diberi dengan sukacita, dikelola dengan tanggung jawab.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {notes.map((note) => (
              <div key={note.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid size-10 place-items-center rounded-full bg-sage-soft text-sage-dark">
                  <note.icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl">{note.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{note.description}</p>
              </div>
            ))}
          </div>

          <blockquote className="mx-auto mt-12 max-w-3xl text-center font-display text-2xl leading-[1.35] text-sage-dark sm:text-3xl">
            “Hendaklah masing-masing memberikan menurut kerelaan hatinya, jangan dengan sedih
            hati atau karena paksaan, sebab Allah mengasihi orang yang memberi dengan sukacita.”
            <span className="mt-3 block text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-muted">
              2 Korintus 9:7
            </span>
          </blockquote>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-white p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="eyebrow">Pertanyaan</p>
              <h2 className="mt-3 font-display text-3xl">Ingin bertanya tentang persembahan?</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                Hubungi sekretariat gereja untuk informasi rekening, laporan keuangan, atau
                kebutuhan diakonia.
              </p>
            </div>
            <ButtonLink href="/kontak">
              Hubungi kami
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
