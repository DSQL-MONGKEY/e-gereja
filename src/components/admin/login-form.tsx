"use client";

import { LockKeyhole, Mail } from "lucide-react";
import { useActionState } from "react";
import { SubmitButton } from "@/components/ui/submit-button";
import { loginAction, type LoginState } from "@/lib/auth-actions";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/demo-auth";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={DEMO_EMAIL}
            className="field pl-9"
            placeholder="nama@gereja.id"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="field-label">
          Kata sandi
        </label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            defaultValue={DEMO_PASSWORD}
            className="field pl-9"
            placeholder="••••••••"
          />
        </div>
      </div>

      {state.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
          {state.error}
        </p>
      )}

      <SubmitButton className="w-full" pendingLabel="Memeriksa...">
        Masuk ke panel
      </SubmitButton>

      <div className="rounded-xl border border-line bg-cream/60 px-4 py-3 text-[11px] leading-5 text-muted">
        <p className="font-semibold uppercase tracking-[0.14em] text-ink">Akun demo</p>
        <p className="mt-1">
          Email: <code className="font-mono text-ink">{DEMO_EMAIL}</code>
        </p>
        <p>
          Kata sandi: <code className="font-mono text-ink">{DEMO_PASSWORD}</code>
        </p>
      </div>
    </form>
  );
}
