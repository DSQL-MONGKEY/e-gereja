import { Badge } from "@/components/ui/badge";
import type { ContentStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: ContentStatus }) {
  if (status === "published") return <Badge tone="sage">Terbit</Badge>;
  if (status === "archived") return <Badge tone="muted">Arsip</Badge>;
  return <Badge tone="sand">Draft</Badge>;
}
