import { ButtonLink } from "@/components/ui/button-link";

export default function PublicNotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.02] sm:text-7xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-muted">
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
  );
}
