import type { ReactNode } from "react";
import { Save } from "lucide-react";
import { CoverPicker } from "@/components/admin/cover-picker";
import { SubmitButton } from "@/components/ui/submit-button";
import { saveSettingsAction } from "@/lib/actions";
import type { SiteSettings } from "@/lib/types";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 className="font-display text-2xl">{title}</h2>
      <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  return (
    <form action={saveSettingsAction} className="space-y-5">
      <Section
        title="Identitas gereja"
        description="Nama dan deskripsi yang muncul di website, metadata, dan footer."
      >
        <div>
          <label htmlFor="churchName" className="field-label">
            Nama gereja
          </label>
          <input
            id="churchName"
            name="churchName"
            defaultValue={settings.churchName}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="shortName" className="field-label">
            Nama pendek
          </label>
          <input
            id="shortName"
            name="shortName"
            defaultValue={settings.shortName}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tagline" className="field-label">
            Tagline
          </label>
          <input
            id="tagline"
            name="tagline"
            defaultValue={settings.tagline}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="description" className="field-label">
            Deskripsi singkat
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={settings.description}
            className="field resize-y"
          />
        </div>
      </Section>

      <Section
        title="Beranda"
        description="Teks utama dan gambar yang tampil di bagian paling atas beranda."
      >
        <div className="sm:col-span-2">
          <label htmlFor="heroHeadline" className="field-label">
            Judul utama
          </label>
          <input
            id="heroHeadline"
            name="heroHeadline"
            defaultValue={settings.heroHeadline}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="heroSubheadline" className="field-label">
            Subjudul
          </label>
          <textarea
            id="heroSubheadline"
            name="heroSubheadline"
            rows={3}
            defaultValue={settings.heroSubheadline}
            className="field resize-y"
          />
        </div>
        <div className="sm:col-span-2">
          <p className="field-label">Gambar hero</p>
          <CoverPicker name="heroImage" defaultValue={settings.heroImage} />
        </div>
      </Section>

      <Section
        title="Kontak"
        description="Alamat, telepon, email, dan jam sekretariat yang tampil di halaman kontak dan footer."
      >
        <div className="sm:col-span-2">
          <label htmlFor="address" className="field-label">
            Alamat
          </label>
          <input id="address" name="address" defaultValue={settings.address} className="field" />
        </div>
        <div>
          <label htmlFor="city" className="field-label">
            Kota / kode pos
          </label>
          <input id="city" name="city" defaultValue={settings.city} className="field" />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Telepon
          </label>
          <input id="phone" name="phone" defaultValue={settings.phone} className="field" />
        </div>
        <div>
          <label htmlFor="whatsapp" className="field-label">
            Nomor WhatsApp
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            defaultValue={settings.whatsapp}
            className="field"
            placeholder="6281234567890"
          />
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={settings.email}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="officeHours" className="field-label">
            Jam sekretariat
          </label>
          <input
            id="officeHours"
            name="officeHours"
            defaultValue={settings.officeHours}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="mapEmbedUrl" className="field-label">
            URL peta (embed)
          </label>
          <input
            id="mapEmbedUrl"
            name="mapEmbedUrl"
            defaultValue={settings.mapEmbedUrl}
            className="field font-mono text-[12px]"
          />
          <p className="mt-1.5 text-[11px] text-muted">
            Gunakan URL embed Google Maps, bukan tautan halaman biasa.
          </p>
        </div>
      </Section>

      <Section
        title="Media sosial"
        description="Tautan media sosial gereja. Kosongkan jika belum ada."
      >
        <div>
          <label htmlFor="instagram" className="field-label">
            Instagram
          </label>
          <input
            id="instagram"
            name="instagram"
            defaultValue={settings.social.instagram}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="youtube" className="field-label">
            YouTube
          </label>
          <input
            id="youtube"
            name="youtube"
            defaultValue={settings.social.youtube}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="facebook" className="field-label">
            Facebook
          </label>
          <input
            id="facebook"
            name="facebook"
            defaultValue={settings.social.facebook}
            className="field"
          />
        </div>
      </Section>

      <Section
        title="Persembahan"
        description="Informasi rekening dan catatan persembahan yang tampil di halaman persembahan."
      >
        <div>
          <label htmlFor="bankName" className="field-label">
            Nama bank
          </label>
          <input
            id="bankName"
            name="bankName"
            defaultValue={settings.donation.bankName}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="accountNumber" className="field-label">
            Nomor rekening
          </label>
          <input
            id="accountNumber"
            name="accountNumber"
            defaultValue={settings.donation.accountNumber}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="accountName" className="field-label">
            Atas nama
          </label>
          <input
            id="accountName"
            name="accountName"
            defaultValue={settings.donation.accountName}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="qrisNote" className="field-label">
            Catatan QRIS
          </label>
          <input
            id="qrisNote"
            name="qrisNote"
            defaultValue={settings.donation.qrisNote}
            className="field"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="donationNote" className="field-label">
            Catatan persembahan
          </label>
          <textarea
            id="donationNote"
            name="donationNote"
            rows={3}
            defaultValue={settings.donation.note}
            className="field resize-y"
          />
        </div>
      </Section>

      <Section
        title="Tentang gereja"
        description="Cerita, visi, dan misi yang tampil di halaman Tentang Kami."
      >
        <div className="sm:col-span-2">
          <label htmlFor="story" className="field-label">
            Cerita gereja
          </label>
          <textarea
            id="story"
            name="story"
            rows={7}
            defaultValue={settings.about.story}
            className="field resize-y"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="vision" className="field-label">
            Visi
          </label>
          <textarea
            id="vision"
            name="vision"
            rows={2}
            defaultValue={settings.about.vision}
            className="field resize-y"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="mission" className="field-label">
            Misi (satu poin per baris)
          </label>
          <textarea
            id="mission"
            name="mission"
            rows={5}
            defaultValue={settings.about.mission.join("\n")}
            className="field resize-y"
          />
        </div>
      </Section>

      <div className="flex justify-end">
        <SubmitButton>
          <Save className="size-4" aria-hidden="true" />
          Simpan pengaturan
        </SubmitButton>
      </div>
    </form>
  );
}
