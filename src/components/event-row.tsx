import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import type { ChurchEvent } from "@/lib/types";
import { formatDate, formatDateRange } from "@/lib/utils";

export function EventRow({ event }: { event: ChurchEvent }) {
  const isMultiDay = Boolean(event.endDate);

  return (
    <Link
      href={`/agenda/${event.slug}`}
      className="group grid grid-cols-[3.25rem_1fr_auto] items-start gap-4 border-b border-line py-6 transition-colors last:border-0 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6"
    >
      <div className="rounded-xl border border-line bg-white px-2 py-2.5 text-center">
        <p className="font-display text-2xl leading-none sm:text-3xl">
          {formatDate(event.startDate, "d")}
        </p>
        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
          {formatDate(event.startDate, "MMM")}
        </p>
      </div>

      <div className="min-w-0 pt-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sage-dark">
            {isMultiDay ? formatDateRange(event.startDate, event.endDate) : "Agenda"}
          </p>
        </div>
        <h3 className="mt-1.5 font-display text-xl leading-[1.2] transition-colors group-hover:text-sage-dark sm:text-2xl">
          {event.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{event.description}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3" aria-hidden="true" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3" aria-hidden="true" />
            {event.location}
          </span>
        </div>
      </div>

      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}
