import { Instagram } from "lucide-react";
import { BRAND, GALLERY, track } from "@/lib/fz-data";
import { cn } from "@/lib/utils";
import { Reveal, SectionHead } from "./primitives";

export function CommunityGallery() {
  const ig = BRAND.instagramUrl || "#comunidade";
  return (
    <section id="comunidade" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHead tag="// 06 — Comunidade" title="O universo não termina na tela." />
        <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
          {GALLERY.map((g, i) => (
            <Reveal key={i} delay={i * 80} className={cn("group relative overflow-hidden bg-graphite", g.cls)}>
              <img src={g.img} alt={g.alt} loading="lazy" className="size-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
              <span className="absolute bottom-3 left-3 tag text-foreground/60">IMG_0{i + 1}</span>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 border-t pt-8 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-4">
            <Instagram className="size-6 shrink-0 text-accent" aria-hidden />
            <span className="min-w-0 break-all font-mono text-lg">{BRAND.instagram}</span>
          </div>
          <a href={ig} onClick={() => track("social_click")} className="tag text-primary hover:underline underline-offset-8">
            Acompanhe a Fronteira Zero →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
