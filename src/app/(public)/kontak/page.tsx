import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/social-icons";
import { PageHero } from "@/components/ui/page-hero";
import { getSettings } from "@/lib/content";
import { formatWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi sekretariat Gereja Emmanuel untuk informasi ibadah, pelayanan, dan kegiatan jemaat.",
};

const socialItems = [
  { key: "instagram" as const, label: "Instagram", icon: InstagramIcon },
  { key: "youtube" as const, label: "YouTube", icon: YoutubeIcon },
  { key: "facebook" as const, label: "Facebook", icon: FacebookIcon },
];

export default async function KontakPage() {
  const settings = await getSettings();
  const socials = socialItems.filter((item) => settings.social[item.key]);

  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Mari terhubung"
        description="Ada pertanyaan tentang ibadah, pelayanan, atau kegiatan? Sekretariat gereja siap membantu."
        image="/images/church-3.jpg"
        imageAlt="Ruang ibadah Gereja Emmanuel"
      />

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <p className="eyebrow">Sekretariat</p>
              <h2 className="mt-4 font-display text-3xl">Kami siap menyapa</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Silakan datang, menelepon, atau mengirim pesan. Kami biasanya membalas dalam
                1–2 hari kerja.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Alamat
                    </p>
                    <p className="mt-1 text-sm leading-6">
                      {settings.address}
                      <br />
                      {settings.city}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Telepon
                    </p>
                    <a
                      href={`tel:${settings.phone.replace(/\s/g, "")}`}
                      className="mt-1 block text-sm hover:text-sage-dark"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      WhatsApp
                    </p>
                    <a
                      href={formatWhatsAppUrl(
                        settings.whatsapp,
                        "Halo, saya ingin bertanya tentang Gereja Emmanuel.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm hover:text-sage-dark"
                    >
                      Chat sekretariat
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-1 block text-sm hover:text-sage-dark"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    <Clock className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Jam sekretariat
                    </p>
                    <p className="mt-1 text-sm">{settings.officeHours}</p>
                  </div>
                </div>
              </div>

              {socials.length > 0 && (
                <div className="mt-7 border-t border-line pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Media sosial
                  </p>
                  <div className="mt-3 flex gap-2">
                    {socials.map(({ key, label, icon: Icon }) => (
                      <a
                        key={key}
                        href={settings.social[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <p className="eyebrow">Kirim pesan</p>
            <h2 className="mt-4 font-display text-3xl">Ada yang bisa kami bantu?</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Isi formulir di bawah ini. Pesan akan diteruskan ke sekretariat gereja.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="container-page">
          <div className="overflow-hidden rounded-3xl border border-line bg-cream">
            <iframe
              src={settings.mapEmbedUrl}
              title={`Lokasi ${settings.churchName}`}
              className="h-[24rem] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
