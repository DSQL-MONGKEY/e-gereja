import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-14 text-center">
      <p className="font-display text-2xl">{title}</p>
      {description && <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{description}</p>}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
