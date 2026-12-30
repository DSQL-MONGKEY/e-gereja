import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/logo";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Masuk — Panel Pengurus",
  description: "Masuk ke panel pengurus Gereja Emmanuel.",
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  const year = new Date().getFullYear();

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative flex h-full flex-col justify-between p-10 text-paper xl:p-14">
          <Logo tone="light" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">
              Panel pengurus
            </p>
            <h1 className="mt-4 max-w-md font-display text-4xl leading-[1.08] xl:text-5xl">
              Ruang kerja untuk melayani jemaat.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-7 text-paper/60">
              Kelola warta, agenda, jadwal ibadah, galeri, dan informasi gereja dalam satu tempat.
            </p>
          </div>
          <p className="text-[11px] text-paper/40">© {year} Gereja Emmanuel</p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-paper px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="mt-10 lg:mt-0">
            <p className="eyebrow">Masuk</p>
            <h1 className="mt-3 font-display text-4xl leading-tight">Selamat datang kembali</h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              Masuk untuk mengelola konten Gereja Emmanuel.
            </p>
          </div>
          <div className="mt-8">
            <LoginForm />
          </div>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Kembali ke website
          </Link>
        </div>
      </div>
    </div>
  );
}
