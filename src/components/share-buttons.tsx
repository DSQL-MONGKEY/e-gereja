"use client";

import { Check, Copy, MessageCircle } from "lucide-react";
import { useState } from "react";
import { FacebookIcon } from "@/components/social-icons";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function currentUrl() {
    return typeof window === "undefined" ? "" : window.location.href;
  }

  function openWindow(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked; the user can still copy the URL manually.
    }
  }

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() =>
          openWindow(
            `https://wa.me/?text=${encodeURIComponent(`${title} ${currentUrl()}`)}`,
          )
        }
        className="btn btn-secondary btn-sm"
      >
        <MessageCircle className="size-3.5" aria-hidden="true" />
        WhatsApp
      </button>
      <button
        type="button"
        onClick={() =>
          openWindow(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl())}`,
          )
        }
        className="btn btn-secondary btn-sm"
      >
        <FacebookIcon className="size-3.5" aria-hidden="true" />
        Facebook
      </button>
      <button type="button" onClick={copyLink} className="btn btn-secondary btn-sm">
        {copied ? (
          <Check className="size-3.5 text-sage-dark" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        {copied ? "Tersalin" : "Salin tautan"}
      </button>
    </div>
  );
}
