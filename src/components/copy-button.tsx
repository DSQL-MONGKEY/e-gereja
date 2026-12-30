"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({ value, label = "Salin" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked; the value remains visible on screen.
    }
  }

  return (
    <button type="button" onClick={copy} className="btn btn-secondary btn-sm">
      {copied ? (
        <Check className="size-3.5 text-sage-dark" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {copied ? "Tersalin" : label}
    </button>
  );
}
