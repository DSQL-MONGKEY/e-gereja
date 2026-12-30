import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

interface StatCardProps {
  label: string;
  value: number | string;
  hint?: string;
  icon: LucideIcon;
  href?: string;
}

export function StatCard({ label, value, hint, icon: Icon, href }: StatCardProps) {
  const content = (
    <div className="h-full rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/20">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-sage-soft text-sage-dark">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        {href && <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />}
      </div>
      <p className="mt-4 font-display text-3xl leading-none">{value}</p>
      <p className="mt-1.5 text-xs font-medium text-ink">{label}</p>
      {hint && <p className="mt-1 text-[11px] text-muted">{hint}</p>}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
