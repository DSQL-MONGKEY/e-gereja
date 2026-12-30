import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EventForm } from "@/components/admin/event-form";
import { getEventById } from "@/lib/content";

export const metadata: Metadata = {
  title: "Edit Agenda — Panel Pengurus",
};

export default async function EditAgendaPage(props: PageProps<"/admin/agenda/[id]">) {
  const { id } = await props.params;
  const event = await getEventById(id);

  if (!event) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Edit agenda" description={event.title} />
      <EventForm event={event} />
    </div>
  );
}
