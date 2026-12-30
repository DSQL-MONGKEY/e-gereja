import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/social-icons";
import type { ServiceSchedule, SiteSettings } from "@/lib/types";
import { formatWhatsAppUrl } from "@/lib/utils";

const exploreLinks = [
  { href: "/warta", label: "Warta" },
  { href: "/agenda", label: "Agenda" },
  { href: "/jadwal-ibadah", label: "Jadwal ibadah" },
  { href: "/renungan", label: "Renungan" },
  { href: "/galeri", label: "Galeri" },
  { href: "/tentang", label: "Tentang kami" },
];

const socialLinks = [
  { key: "instagram" as const, label: "Instagram", icon: InstagramIcon },
  { key: "youtube" as const, label: "YouTube", icon: YoutubeIcon },
  { key: "facebook" as const, label: "Facebook", icon: FacebookIcon },
];

export function SiteFooter({
  settings,
  schedules,
}: {
  settings: SiteSettings;
  schedules: ServiceSchedule[];
}) {
  const city = settings.city.split(",")[0]?.trim() || "Bandung";
  const year = new Date().getFullYear();
  const activeSocial = socialLinks.filter((item) => settings.social[item.key]);

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[30vw] leading-none text-paper/[0.035]"
      >
        {settings.shortName}
      </span>

      <div className="container-page relative z-10 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1fr]">
          <div>
            <Logo
              tone="light"
              name={settings.churchName}
              city={city}
            />
            <p className="mt-6 max-w-sm text-sm leading-7 text-paper/60">
              {settings.tagline} Sebuah rumah bagi siapa pun yang ingin bertumbuh,
              berbagi, dan melayani bersama.
            </p>
            {activeSocial.length > 0 && (
              <div className="mt-6 flex gap-2">
                {activeSocial.map(({ key, label, icon: Icon }) => (
                  <a
                    key={key}
                    href={settings.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper/40 hover:text-paper"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/40">
              Jelajahi
            </p>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/40">
              Ibadah
            </p>
            <ul className="mt-5 space-y-4">
              {schedules.slice(0, 3).map((schedule) => (
                <li key={schedule.id}>
                  <p className="text-sm font-medium text-paper/90">{schedule.title}</p>
                  <p className="mt-1 text-xs text-paper/50">
                    {schedule.day}, {schedule.time} · {schedule.location}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/jadwal-ibadah"
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-paper/70 transition-colors hover:text-paper"
            >
              Lihat semua jadwal
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/40">
              Kontak
            </p>
            <ul className="mt-5 space-y-4 text-sm text-paper/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-paper/40" aria-hidden="true" />
                <span>
                  {settings.address}
                  <br />
                  {settings.city}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-paper/40" aria-hidden="true" />
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-paper">
                  {settings.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-paper/40" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-paper">
                  {settings.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-paper/40" aria-hidden="true" />
                <span>{settings.officeHours}</span>
              </li>
            </ul>
            <a
              href={formatWhatsAppUrl(settings.whatsapp, "Halo, saya ingin bertanya tentang Gereja Emmanuel.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm mt-6 border-paper/20 text-paper hover:border-paper/50"
            >
              WhatsApp sekretariat
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 text-[11px] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings.churchName}. Dibuat dengan kasih untuk jemaat.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/kontak" className="transition-colors hover:text-paper/80">
              Kontak
            </Link>
            <Link href="/admin" className="transition-colors hover:text-paper/80">
              Panel pengurus
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
