"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/warta", label: "Warta" },
  { href: "/agenda", label: "Agenda" },
  { href: "/jadwal-ibadah", label: "Jadwal" },
  { href: "/renungan", label: "Renungan" },
  { href: "/galeri", label: "Galeri" },
  { href: "/tentang", label: "Tentang" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({
  churchName,
  city,
}: {
  churchName: string;
  city: string;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  function toggleMenu() {
    setOpenPath((current) => (current === pathname ? null : pathname));
  }

  function closeMenu() {
    setOpenPath(null);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Logo name={churchName} city={city} />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative py-2 text-[13px] font-medium transition-colors",
                isActive(pathname, link.href)
                  ? "text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              {link.label}
              {isActive(pathname, link.href) && (
                <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-sage" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/kontak" className="btn btn-secondary btn-sm">
            Hubungi Kami
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={toggleMenu}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-paper px-5 pb-7 pt-5 shadow-soft lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={cn(
                  "border-b border-line/70 py-3.5 font-display text-2xl tracking-[-0.02em]",
                  isActive(pathname, link.href) ? "text-sage-dark" : "text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/kontak" onClick={closeMenu} className="btn btn-primary mt-6 w-full">
            Hubungi Kami
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
