import { PRICE_PLACEHOLDER, PRODUCTS, SIZES_DEMO, track } from "@/lib/fz-data";
import { Reveal, SectionHead } from "./primitives";

export function FeaturedProducts() {
  return (
    <section id="produtos" className="border-y bg-graphite py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <SectionHead tag="// 03 — Equipamento" title="Equipamento para outra realidade." sub="Design urbano. Identidade digital. Atitude sem fronteiras." />
        <ul className="mt-14 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <li key={p.sku} className={i % 2 ? "lg:mt-16" : ""}>
              <Reveal delay={i * 100}>
                <article className="group">
                  <div className="relative overflow-hidden bg-surface">
                    <img src={p.img} alt={p.alt} loading="lazy" width={768} height={960} className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                    <span className="absolute left-3 top-3 bg-background/80 px-2 py-1 tag text-foreground/70">Demo • {p.sku}</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <span className="font-mono text-sm text-muted-foreground" title="Preço a definir">{PRICE_PLACEHOLDER}</span>
                  </div>
                  <p className="mt-2 tag text-muted-foreground">Tamanhos (demo): {SIZES_DEMO.join(" / ")}</p>
                  <a href="#newsletter" onClick={() => track("product_click", { sku: p.sku })}
                    className="mt-4 flex min-h-11 items-center justify-between border border-foreground/20 px-4 tag transition-colors hover:border-primary hover:text-primary">
                    Ver produto <span aria-hidden>→</span>
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-12 tag text-muted-foreground">* Produtos conceituais. Preços e tamanhos são placeholders — loja ainda não ativa.</p>
      </div>
    </section>
  );
}
