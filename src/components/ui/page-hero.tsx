import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MediaImage } from "./media-image";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
  imageAlt?: string;
  top?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "Kegiatan Gereja Emmanuel",
  top,
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line", className)}>
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="container-page relative py-14 sm:py-18 lg:py-24">
        <div
          className={cn(
            "grid gap-10",
            image ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-end" : "max-w-4xl",
          )}
        >
          <div className="animate-fade-up">
            {top && <div className="mb-6">{top}</div>}
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-5 max-w-3xl font-display text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-[15px] leading-8 text-muted sm:text-base">
                {description}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
          {image && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-cream lg:aspect-[5/4]">
              <MediaImage
                src={image}
                alt={imageAlt}
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
