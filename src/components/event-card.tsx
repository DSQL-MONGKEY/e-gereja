import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MediaImage } from "@/components/ui/media-image";
import type { ChurchEvent } from "@/lib/types";
import { formatDate, formatDateRange } from "@/lib/utils";

export function EventCard({ event }: { event: ChurchEvent }) {
  return (
    <Link
      href={`/agenda/${event.slug}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-white card-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cream">
        <MediaImage
          src={event.coverImage}
          alt={event.title}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4 rounded-xl border border-white/40 bg-paper/95 px-3 py-2 text-center shadow-sm backdrop-blur">
          <p className="font-display text-2xl leading-none">{formatDate(event.startDate, "d")}</p>
          <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
            {formatDate(event.startDate, "MMM")}
          </p>
        </div>
        <ArrowUpRight className="absolute right-4 top-4 size-4 text-paper/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="sand">{event.endDate ? "Beberapa hari" : "Agenda"}</Badge>
          <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
            {event.endDate ? formatDateRange(event.startDate, event.endDate) : formatDate(event.startDate)}
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl leading-[1.15] transition-colors group-hover:text-sage-dark">
          {event.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{event.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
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
    </Link>
  );
}
