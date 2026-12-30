# Gereja Emmanuel — Website Demo

Website gereja dengan portal publik untuk jemaat dan panel pengurus untuk mengelola konten.
Versi ini adalah **demo dengan data dummy** yang disimpan di `data/content.json`.

> Semua nama, alamat, nomor telepon, jadwal, dan isi warta adalah placeholder. Ganti dengan
> data gereja yang sebenarnya sebelum dipublikasikan.

## Menjalankan proyek

```bash
bun install
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Jika port 3000 sedang dipakai, Next.js otomatis memakai port lain (misalnya 3001) — lihat
output terminal.

## Akun demo panel pengurus

- URL: `/admin/login`
- Email: `admin@gereja.local`
- Kata sandi: `admin123`

Login demo menggunakan cookie sesi sederhana. Untuk produksi, ganti dengan Supabase Auth.

## Fitur

### Portal publik

- Beranda dengan hero, pengumuman, warta terbaru, agenda, jadwal, renungan, dan galeri.
- Warta: daftar, filter kategori, pencarian, pagination, halaman detail.
- Agenda: daftar kegiatan mendatang, arsip, halaman detail, tambah ke Google Calendar.
- Renungan: daftar dan halaman detail.
- Jadwal ibadah: jadwal rutin dan agenda khusus.
- Galeri: album foto dengan lightbox.
- Tentang: cerita, visi, misi, nilai, dan tim pelayanan.
- Kontak: informasi sekretariat, peta OpenStreetMap, dan formulir pesan.
- Persembahan: informasi rekening, placeholder QRIS, dan catatan pengelolaan.
- SEO: metadata, Open Graph, sitemap, robots, dan JSON-LD.

### Panel pengurus

- Login dan logout.
- Ringkasan statistik konten.
- CRUD warta dan renungan (draft, terbit, arsip, pin di beranda).
- CRUD agenda.
- CRUD jadwal ibadah.
- CRUD album galeri dengan pemilih foto.
- CRUD pengumuman dengan masa aktif.
- Pengaturan identitas gereja, hero, kontak, media sosial, persembahan, dan halaman tentang.
- Kotak masuk pesan dari formulir kontak.

## Struktur data demo

Semua konten disimpan di [`data/content.json`](data/content.json):

- `settings` — identitas gereja, kontak, hero, persembahan, tentang.
- `posts` — warta dan renungan.
- `events` — agenda.
- `schedules` — jadwal ibadah.
- `albums` — album dan foto galeri.
- `announcements` — pengumuman.
- `messages` — pesan dari formulir kontak.

Perubahan dari panel pengurus langsung ditulis ke file tersebut. Untuk mengembalikan data
demo ke kondisi awal, pulihkan file dari version control atau simpan salinan cadangan sebelum
mengedit.

> Catatan: penyimpanan file lokal hanya cocok untuk demo di komputer sendiri. Di Vercel,
> filesystem bersifat read-only, jadi penyimpanan permanen perlu Supabase (atau database lain).

## Gambar

Gambar di `public/images/` adalah foto placeholder dari Unsplash untuk keperluan demo.
Ganti dengan foto kegiatan gereja yang asli, dan pastikan sudah mendapatkan izin dari orang
yang tampil di foto — terutama anak-anak.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Lucide React untuk ikon
- date-fns untuk format tanggal Indonesia
- Bun sebagai package manager

## Struktur proyek

```text
src/
  app/
    (public)/          # halaman publik dengan header dan footer
    admin/
      login/           # halaman login
      (dashboard)/     # panel pengurus dengan sidebar
    sitemap.ts
    robots.ts
  components/
    admin/             # form dan komponen panel
    ui/                # komponen dasar
  lib/
    actions.ts         # server actions CRUD demo
    auth.ts            # sesi demo
    content.ts         # baca/tulis data JSON
    types.ts
    utils.ts
data/
  content.json         # data dummy
public/
  images/              # foto placeholder
```

## Langkah menuju produksi

1. Buat project Supabase (region Singapura disarankan untuk pengguna Indonesia).
2. Buat tabel `profiles`, `categories`, `posts`, `events`, `service_schedules`,
   `gallery_albums`, `gallery_photos`, `announcements`, dan `site_settings`.
3. Aktifkan Row Level Security: publik hanya membaca konten `published`; staff dapat menulis.
4. Buat bucket Storage `media` untuk foto, dengan kebijakan baca publik dan tulis khusus staff.
5. Ganti `src/lib/content.ts` dan `src/lib/actions.ts` dengan query Supabase.
6. Ganti login demo di `src/lib/auth.ts` dan `src/lib/auth-actions.ts` dengan Supabase Auth
   (`@supabase/ssr`).
7. Tambahkan environment variable:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (hanya server, jika diperlukan)
   - `NEXT_PUBLIC_SITE_URL`
8. Deploy ke Vercel dan hubungkan domain gereja.
9. Ganti semua data dummy dan foto placeholder.
10. Buat panduan singkat untuk pengurus: cara menulis warta, upload foto, dan menerbitkan konten.

## Deploy ke Vercel

1. Hubungkan repository ke Vercel.
2. Tambahkan environment variable yang diperlukan.
3. Deploy.
4. Atur domain dan redirect URL autentikasi di Supabase.

## Catatan teknis

- `cacheComponents` dimatikan karena data demo dibaca dari file lokal dan halaman perlu
  dirender saat request. Untuk produksi dengan Supabase, pertimbangkan ISR/revalidasi.
- `src/proxy.ts` melindungi `/admin` secara optimistis; pengecekan sesi yang sebenarnya tetap
  dilakukan di layout panel pengurus dan di setiap server action.
- Server actions selalu memanggil `requireSession()` sebelum menulis data.
