import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/logo";
import { logoutAction } from "@/lib/auth-actions";
import { requireSession } from "@/lib/auth";
import { getUnreadMessageCount } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireSession();
  const unreadMessages = await getUnreadMessageCount();

  return (
    <div className="min-h-screen bg-[#f5f4ef]">
      <div className="mx-auto flex min-h-screen max-w-[96rem]">
        <aside className="hidden w-64 shrink-0 border-r border-line bg-paper lg:flex lg:flex-col">
          <div className="flex h-16 items-center gap-3 border-b border-line px-5">
            <Logo href="/admin" compact />
            <div className="h-5 w-px bg-line" />
            <span className="text-sm font-medium">Panel Pengurus</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <AdminNav unreadMessages={unreadMessages} />
          </div>
          <div className="border-t border-line p-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              Lihat website
            </Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
            <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 lg:hidden">
                <Logo href="/admin" compact />
                <span className="text-sm font-medium">Panel Pengurus</span>
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-medium">Panel Pengurus</p>
                <p className="text-[11px] text-muted">Kelola konten gereja</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden rounded-full border border-line px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:inline">
                  Mode demo
                </span>
                <span className="hidden text-xs text-muted xl:inline">{session.email}</span>
                <form action={logoutAction}>
                  <button type="submit" className="btn btn-secondary btn-sm">
                    Keluar
                  </button>
                </form>
              </div>
            </div>
            <div className="border-t border-line px-4 py-3 lg:hidden">
              <AdminNav unreadMessages={unreadMessages} />
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
