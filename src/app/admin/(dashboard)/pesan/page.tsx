import type { Metadata } from "next";
import { CheckCircle2, Mail, MailOpen, Trash2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Badge } from "@/components/ui/badge";
import { ConfirmSubmitButton, SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/ui/empty-state";
import { deleteMessageAction, markMessageReadAction } from "@/lib/actions";
import { getMessages } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pesan — Panel Pengurus",
};

export default async function AdminPesanPage() {
  const messages = await getMessages();
  const unread = messages.filter((message) => !message.read).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Pesan"
        description="Pesan yang dikirim melalui formulir kontak website."
        action={
          <Badge tone={unread > 0 ? "sage" : "muted"}>
            {unread} belum dibaca
          </Badge>
        }
      />

      {messages.length > 0 ? (
        <div className="space-y-4">
          {messages.map((message) => (
            <article
              key={message.id}
              className={`rounded-2xl border bg-white p-5 ${
                message.read ? "border-line" : "border-sage/30"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-dark">
                    {message.read ? (
                      <MailOpen className="size-4" aria-hidden="true" />
                    ) : (
                      <Mail className="size-4" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{message.name}</p>
                    <a
                      href={`mailto:${message.email}`}
                      className="text-xs text-muted hover:text-ink"
                    >
                      {message.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                    {formatDate(message.createdAt, "d MMM yyyy, HH.mm")}
                  </span>
                  {!message.read && <Badge tone="sage">Baru</Badge>}
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line border-t border-line pt-4 text-sm leading-7 text-ink/80">
                {message.message}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                {!message.read && (
                  <form action={markMessageReadAction}>
                    <input type="hidden" name="id" value={message.id} />
                    <SubmitButton variant="secondary" className="btn-sm" pendingLabel="...">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      Tandai dibaca
                    </SubmitButton>
                  </form>
                )}
                <form action={deleteMessageAction}>
                  <input type="hidden" name="id" value={message.id} />
                  <ConfirmSubmitButton message="Hapus pesan ini?">
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    Hapus
                  </ConfirmSubmitButton>
                </form>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Belum ada pesan"
          description="Pesan dari formulir kontak website akan muncul di sini."
        />
      )}
    </div>
  );
}
