import { cn, renderRichText } from "@/lib/utils";

export function Prose({ content, className }: { content: string; className?: string }) {
  return (
    <div
      className={cn("prose-church", className)}
      dangerouslySetInnerHTML={{ __html: renderRichText(content) }}
    />
  );
}
