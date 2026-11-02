import img from "@/assets/manifesto.jpg";
import { CtaLink, Reveal, Tag } from "./primitives";

export function BrandManifesto() {
  return (
    <section id="manifesto" className="relative overflow-hidden bg-background py-24 lg:py-40">
      <div aria-hidden className="pointer-events-none absolute -left-4 top-10 select-none font-display text-[22vw] font-bold leading-none text-foreground/[0.03]">ZERO</div>
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <img src={img} alt="Silhueta em um terraço diante de uma cidade futurista iluminada" loading="lazy" width={1280} height={1600} className="aspect-[4/5] w-full object-cover" />
            <div aria-hidden className="absolute -right-3 -top-3 size-16 border-r border-t border-primary" />
            <div aria-hidden className="absolute -bottom-3 -left-3 size-16 border-b border-l border-primary" />
            <span className="absolute bottom-4 right-4 tag text-foreground/70">REF // MNF-00</span>
          </div>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal><Tag>// 04 — Manifesto</Tag></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-5xl font-bold uppercase leading-[0.9] sm:text-6xl lg:text-7xl">
              Não existe uma <span className="text-primary">única</span> realidade.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 space-y-5 border-l border-primary/50 pl-6 text-lg leading-relaxed text-foreground/80">
              <p>Entre o mundo físico e o digital, entre a nostalgia e o futuro, existe uma geração que não aceita fronteiras impostas.</p>
              <p>A Fronteira Zero transforma referências geek, tecnologia e cultura urbana em uma linguagem própria.</p>
              <p className="text-foreground">Não se trata apenas do que você veste. Trata-se do universo que você escolhe representar.</p>
            </div>
          </Reveal>
          <Reveal delay={300} className="mt-10"><CtaLink href="#diferenciais" variant="ghost">Entenda nosso universo</CtaLink></Reveal>
        </div>
      </div>
    </section>
  );
}
