import { Cpu, Fingerprint, Globe2, Hexagon } from "lucide-react";
import { Reveal, SectionHead } from "./primitives";

const items = [
  { icon: Hexagon, t: "Design com identidade", d: "Estética inspirada na cultura geek, nos games e no futuro digital." },
  { icon: Globe2, t: "Cultura sem fronteiras", d: "Referências que conectam tecnologia, arte e estilo urbano." },
  { icon: Fingerprint, t: "Expressão individual", d: "Peças pensadas para quem deseja expressar sua personalidade." },
  { icon: Cpu, t: "Experiência digital", d: "Uma navegação moderna, rápida e intuitiva em qualquer dispositivo." },
];

export function BrandDifferentials() {
  return (
    <section id="diferenciais" className="grid-lines border-y bg-graphite py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHead tag="// 05 — Sistema" title="Criada para quem vive o extraordinário." />
        <div className="mt-14 grid border-l border-t sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 100} className="group border-b border-r bg-background/60 p-8 transition-colors hover:bg-background">
              <div className="flex items-center justify-between">
                <Icon className="size-6 text-primary" strokeWidth={1.4} aria-hidden />
                <span className="tag text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-12 text-xl font-bold uppercase">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              <div aria-hidden className="mt-8 h-px w-8 bg-accent transition-all duration-500 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
