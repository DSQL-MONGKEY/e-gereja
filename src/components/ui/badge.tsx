import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "sage" | "sand" | "outline" | "dark" | "muted";

const tones: Record<BadgeTone, string> = {
  sage: "bg-sage-soft text-sage-dark",
  sand: "bg-sand text-ink",
  outline: "border border-line text-muted",
  dark: "bg-ink text-paper",
  muted: "bg-cream text-muted",
};

export function Badge({
  children,
  tone = "sage",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
