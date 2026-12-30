"use client";

import {
  BookOpen,
  CalendarDays,
  Clock,
  Images,
  LayoutDashboard,
  Mail,
  Megaphone,
  Newspaper,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Ringkasan", icon: LayoutDashboard, exact: true },
  { href: "/admin/warta", label: "Warta", icon: Newspaper },
  { href: "/admin/renungan", label: "Renungan", icon: BookOpen },
  { href: "/admin/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/admin/jadwal", label: "Jadwal", icon: Clock },
  { href: "/admin/galeri", label: "Galeri", icon: Images },
  { href: "/admin/pengumuman", label: "Pengumuman", icon: Megaphone },
  { href: "/admin/pesan", label: "Pesan", icon: Mail },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminNav({ unreadMessages = 0 }: { unreadMessages?: number }) {
  const pathname = usePathname();

  return (
    <>
      <nav aria-label="Navigasi panel pengurus" className="hidden flex-col gap-1 lg:flex">
        {items.map((item) => {
          const active = isActive(pathname, item.href, item.exact);
          const badge = item.href === "/admin/pesan" ? unreadMessages : 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-ink text-paper"
                  : "text-muted hover:bg-cream hover:text-ink",
              )}
            >
              <item.icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              {badge > 0 && (
                <span
                  className={cn(
                    "grid size-5 place-items-center rounded-full text-[10px] font-semibold",
                    active ? "bg-paper/15 text-paper" : "bg-sage-soft text-sage-dark",
                  )}
                >
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <nav
        aria-label="Navigasi panel pengurus seluler"
        className="flex gap-2 overflow-x-auto pb-1 lg:hidden"
      >
        {items.map((item) => {
          const active = isActive(pathname, item.href, item.exact);
          const badge = item.href === "/admin/pesan" ? unreadMessages : 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-paper text-muted",
              )}
            >
              <item.icon className="size-3.5" aria-hidden="true" />
              {item.label}
              {badge > 0 && (
                <span
                  className={cn(
                    "grid size-4 place-items-center rounded-full text-[9px] font-semibold",
                    active ? "bg-paper/15 text-paper" : "bg-sage-soft text-sage-dark",
                  )}
                >
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
