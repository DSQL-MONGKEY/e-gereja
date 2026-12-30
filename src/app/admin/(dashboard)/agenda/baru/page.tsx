import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EventForm } from "@/components/admin/event-form";

export const metadata: Metadata = {
  title: "Tambah Agenda — Panel Pengurus",
};

export default function NewAgendaPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Tambah agenda"
        description="Buat kegiatan baru untuk ditampilkan di halaman agenda dan beranda."
      />
      <EventForm />
    </div>
  );
}
