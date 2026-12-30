import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
  tone?: "dark" | "light";
  compact?: boolean;
  name?: string;
  city?: string;
}

export function Logo({
  className,
  href = "/",
  tone = "dark",
  compact = false,
  name = "Gereja Emmanuel",
  city = "Bandung",
}: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${name} — Beranda`}
      className={cn(
        "group inline-flex items-center gap-2.5",
        tone === "light" ? "text-paper" : "text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full border transition-colors",
          tone === "light"
            ? "border-paper/25 bg-paper/5"
            : "border-ink/15 bg-white/70 group-hover:border-sage/50",
        )}
      >
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-5">
          <path
            d="M7 26V14a9 9 0 0 1 18 0v12"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M16 10.5v13M12.5 15.5h7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.15rem] tracking-[-0.03em]">{name}</span>
          <span
            className={cn(
              "mt-1 text-[9px] font-semibold uppercase tracking-[0.22em]",
              tone === "light" ? "text-paper/55" : "text-muted",
            )}
          >
            {city}
          </span>
        </span>
      )}
    </Link>
  );
}
