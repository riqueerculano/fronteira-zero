import { COLLECTIONS, track } from "@/lib/fz-data";
import { cn } from "@/lib/utils";
import { Reveal, SectionHead } from "./primitives";

const layouts = ["lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto", "lg:col-span-5 aspect-[4/5] lg:aspect-[5/4]", "lg:col-span-5 aspect-[4/5] lg:aspect-[5/4]"];

export function CollectionsSection() {
  return (
    <section id="colecoes" className="relative bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead tag="// 02 — Universos" title="Escolha seu universo." sub="Cada drop é uma nova forma de expressar sua identidade." />
          <p className="tag text-muted-foreground">Coleções conceituais • demonstração</p>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.id} delay={i * 120} className={cn("relative", layouts[i])}>
              <a href="#produtos" onClick={() => track("collection_click", { id: c.code })}
                className="group absolute inset-0 block overflow-hidden border bg-graphite">
                <img src={c.img} alt={c.alt} loading="lazy" width={832} height={1152}
                  className="size-full object-cover opacity-80 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-100" />
                <div aria-hidden className="absolute inset-0 fade-bottom" />
                <div aria-hidden className="absolute inset-0 border border-primary opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute left-5 top-5 flex gap-3 tag"><span className="text-primary">{c.id}</span><span className="text-foreground/60">{c.code}</span></div>
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <h3 className={cn("font-bold uppercase leading-none", i === 0 ? "text-5xl lg:text-7xl" : "text-4xl lg:text-5xl")}>{c.name}</h3>
                  <p className="mt-3 max-w-sm text-sm text-foreground/75">{c.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 tag text-primary">Explorar universo <span className="transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
