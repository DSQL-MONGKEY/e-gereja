import type { ServiceSchedule } from "@/lib/types";

export function ScheduleTable({ schedules }: { schedules: ServiceSchedule[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {schedules.map((schedule) => (
        <div
          key={schedule.id}
          className="grid gap-1.5 py-5 sm:grid-cols-[0.55fr_0.55fr_1.35fr_0.9fr] sm:items-baseline sm:gap-6"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            {schedule.day}
          </p>
          <p className="font-display text-xl leading-none sm:text-2xl">{schedule.time}</p>
          <div>
            <p className="text-sm font-medium">{schedule.title}</p>
            {schedule.notes && <p className="mt-1 text-xs leading-5 text-muted">{schedule.notes}</p>}
          </div>
          <p className="text-xs text-muted sm:text-right">{schedule.location}</p>
        </div>
      ))}
    </div>
  );
}
