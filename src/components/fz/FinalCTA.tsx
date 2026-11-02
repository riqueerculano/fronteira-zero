import img from "@/assets/final-cta.jpg";
import { CtaLink, Reveal, Tag } from "./primitives";

export function FinalCTA() {
  return (
    <section className="grain relative overflow-hidden border-t py-32 lg:py-48">
      <img src={img} alt="" aria-hidden loading="lazy" width={1920} height={1024} className="absolute inset-0 size-full object-cover opacity-80" />
      <div aria-hidden className="absolute inset-0 fade-bottom" />
      <Reveal className="relative mx-auto max-w-4xl px-5 text-center">
        <Tag>// 09 — Saída</Tag>
        <h2 className="mt-6 text-[clamp(3rem,10vw,8rem)] font-bold uppercase leading-[0.85]">Atravesse a <span className="text-primary">fronteira.</span></h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-foreground/80">Descubra uma nova forma de vestir sua identidade.</p>
        <div className="mt-10 flex justify-center"><CtaLink href="#colecoes" event="final_cta">Explorar a Fronteira Zero</CtaLink></div>
      </Reveal>
    </section>
  );
}
