import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-line">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Kembali ke beranda
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-20">
        <div className="max-w-xl text-center">
          <div className="flex justify-center">
            <p className="eyebrow">404</p>
          </div>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">
            Halaman tidak ditemukan
          </h1>
          <p className="mt-5 text-sm leading-7 text-muted">
            Mungkin tautannya sudah berubah, atau halaman ini belum tersedia. Mari kembali ke
            tempat yang pasti.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Kembali ke beranda</ButtonLink>
            <ButtonLink href="/warta" variant="secondary">
              Lihat warta
            </ButtonLink>
          </div>
        </div>
      </main>

      <footer className="border-t border-line py-6 text-center text-[11px] text-muted">
        © {year} Gereja Emmanuel
      </footer>
    </div>
  );
}
