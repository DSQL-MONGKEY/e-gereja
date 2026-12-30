"use client";

import { CheckCircle2 } from "lucide-react";
import { useActionState } from "react";
import { SubmitButton } from "@/components/ui/submit-button";
import { sendMessageAction, type ContactFormState } from "@/lib/actions";

const initialState: ContactFormState = {};

export function ContactForm() {
  const [state, formAction] = useActionState(sendMessageAction, initialState);

  if (state.success) {
    return (
      <div className="rounded-2xl border border-sage/20 bg-sage-soft p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-sage-dark" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl">Pesan Anda sudah tercatat</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
          Terima kasih sudah menghubungi kami. Tim sekretariat akan membalas melalui email
          dalam 1–2 hari kerja.
        </p>
        <p className="mt-4 text-[11px] text-muted">
          Mode demo: pesan tersimpan di panel pengurus, belum dikirim melalui email.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div>
        <label htmlFor="contact-name" className="field-label">
          Nama
        </label>
        <input
          id="contact-name"
          name="name"
          required
          className="field"
          placeholder="Nama lengkap Anda"
          autoComplete="name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="field-label">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="field"
          placeholder="nama@email.com"
          autoComplete="email"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="field-label">
          Pesan
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="Ada yang bisa kami bantu?"
        />
      </div>
      {state.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <SubmitButton className="w-full" pendingLabel="Mengirim...">
        Kirim pesan
      </SubmitButton>
      <p className="text-[11px] leading-5 text-muted">
        Dengan mengirim pesan, Anda setuju data ini digunakan hanya untuk keperluan komunikasi
        dengan sekretariat gereja.
      </p>
    </form>
  );
}
