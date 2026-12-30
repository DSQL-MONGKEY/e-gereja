import { clsx, type ClassValue } from "clsx";
import { format, isValid, parseISO } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function formatDate(iso: string, pattern = "d MMMM yyyy") {
  const date = parseISO(iso);
  if (!isValid(date)) return iso;
  return format(date, pattern, { locale: localeId });
}

export function formatDateShort(iso: string) {
  return formatDate(iso, "d MMM yyyy");
}

export function formatDateRange(start: string, end?: string) {
  if (!end) return formatDate(start);
  const startDate = parseISO(start);
  const endDate = parseISO(end);
  if (!isValid(startDate) || !isValid(endDate)) return formatDate(start);
  if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
    return `${format(startDate, "d", { locale: localeId })}–${format(endDate, "d MMMM yyyy", { locale: localeId })}`;
  }
  return `${format(startDate, "d MMM", { locale: localeId })} – ${format(endDate, "d MMM yyyy", { locale: localeId })}`;
}

export function toDateInputValue(iso: string) {
  if (!iso) return "";
  return iso.slice(0, 10);
}

export function isUpcoming(iso: string) {
  const date = parseISO(iso);
  if (!isValid(date)) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);
  return date.getTime() >= today.getTime();
}

export function isAnnouncementActive(startsAt: string, endsAt: string) {
  const now = new Date();
  const start = parseISO(startsAt);
  const end = parseISO(endsAt);
  if (!isValid(start) || !isValid(end)) return false;
  end.setHours(23, 59, 59, 999);
  return now >= start && now <= end;
}

export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getInitials(name: string) {
  const honorifics = new Set([
    "pdt.",
    "pnt.",
    "pendeta",
    "penatua",
    "diaken",
    "bapak",
    "ibu",
    "pak",
    "bu",
  ]);

  return name
    .split(/\s+/)
    .filter(Boolean)
    .filter((part) => !honorifics.has(part.toLowerCase()))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeUrl(value: string) {
  if (!/^(https?:\/\/|mailto:)/i.test(value)) return null;
  return value.replaceAll('"', "%22").replaceAll("'", "%27");
}

function renderInline(value: string) {
  return value
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, url: string) => {
      const href = safeUrl(url);
      if (!href) return match;
      return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

/**
 * Renders the simple text format used by the demo CMS.
 * HTML is escaped first, so content authored in the admin panel is safe.
 */
export function renderRichText(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return "";

  const blocks = trimmed.split(/\n{2,}/);

  return blocks
    .map((block) => {
      const lines = block.split("\n").map((line) => line.trimEnd());
      const first = lines[0]?.trim() ?? "";

      if (!first) return "";
      if (first === "---") return "<hr />";
      if (first.startsWith("### ")) {
        return `<h3>${renderInline(escapeHtml(first.slice(4)))}</h3>`;
      }
      if (first.startsWith("## ")) {
        return `<h2>${renderInline(escapeHtml(first.slice(3)))}</h2>`;
      }
      if (first.startsWith("# ")) {
        return `<h2>${renderInline(escapeHtml(first.slice(2)))}</h2>`;
      }
      if (first.startsWith("> ")) {
        const quote = lines.map((line) => line.replace(/^>\s?/, "")).join(" ");
        return `<blockquote>${renderInline(escapeHtml(quote))}</blockquote>`;
      }
      if (lines.every((line) => /^[-*]\s+/.test(line))) {
        return `<ul>${lines
          .map(
            (line) =>
              `<li>${renderInline(escapeHtml(line.replace(/^[-*]\s+/, "")))}</li>`,
          )
          .join("")}</ul>`;
      }
      if (lines.every((line) => /^\d+\.\s+/.test(line))) {
        return `<ol>${lines
          .map(
            (line) =>
              `<li>${renderInline(escapeHtml(line.replace(/^\d+\.\s+/, "")))}</li>`,
          )
          .join("")}</ol>`;
      }

      return `<p>${renderInline(lines.map((line) => escapeHtml(line)).join("<br />"))}</p>`;
    })
    .join("");
}

export function formatWhatsAppUrl(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
