import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { PRICE_PLACEHOLDER, PRODUCTS, SIZES_DEMO } from "@/lib/fz-data";
import { Reveal, Tag } from "./primitives";

type ProductDetailProps = {
  product: (typeof PRODUCTS)[number];
};

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-background pb-24 pt-28 lg:pt-36">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <a
          href="/#produtos"
          className="mb-8 inline-flex min-h-11 items-center gap-2 tag text-foreground/70 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Voltar ao catálogo
        </a>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden border border-foreground/10 bg-surface">
              <img
                src={product.img}
                alt={product.alt}
                width={960}
                height={1200}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-background/85 px-3 py-2 tag text-foreground/80">
                DEMO // {product.sku}
              </span>
            </div>
          </Reveal>

          <div className="lg:sticky lg:top-28">
            <Reveal delay={100}>
              <Tag>// {product.universe}</Tag>
              <p className="mt-5 tag text-muted-foreground">{product.sku} / FRONTEIRA ZERO</p>
              <h1 className="mt-3 text-4xl font-bold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
                {product.description}
              </p>

              <div className="mt-8 border-y border-foreground/15 py-5">
                <p className="font-mono text-2xl font-semibold" title="Preço demonstrativo">
                  {PRICE_PLACEHOLDER}
                </p>
                <p className="mt-1 tag text-muted-foreground">
                  Preço demonstrativo — produto conceitual.
                </p>
              </div>

              <fieldset className="mt-8">
                <legend className="tag text-foreground/80">
                  Selecione um tamanho (demonstração)
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SIZES_DEMO.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedSize(size)}
                        className={`grid size-12 place-items-center border tag transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-foreground/25 text-foreground hover:border-primary hover:text-primary"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 min-h-5 tag text-muted-foreground" aria-live="polite">
                  {selectedSize
                    ? `Tamanho selecionado: ${selectedSize} (apenas demonstração).`
                    : "Escolha um tamanho para testar a interação."}
                </p>
              </fieldset>

              <div className="mt-8 border border-primary/40 bg-primary/5 p-4">
                <p className="tag text-primary">PROJETO CONCEITUAL</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                  Esta página faz parte de um projeto de portfólio. Não há venda, estoque, checkout
                  ou processamento de pedidos.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}
