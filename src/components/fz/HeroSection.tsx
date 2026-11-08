import hero from "@/assets/hero.jpg";
import { CtaLink, Tag } from "./primitives";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-section grain relative flex min-h-[calc(100svh-2rem)] items-end overflow-hidden lg:items-center">
      <img src={hero} alt="Modelo com camiseta oversized de estampa futurista em beco neon à noite" width={1920} height={1088} fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[72%_center] animate-[rise_1.6s_ease-out_both]" />
      <div aria-hidden className="absolute inset-0 hero-shade" />
      <div aria-hidden className="absolute inset-0 fade-bottom" />
      <div aria-hidden className="absolute inset-0 grid-lines opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/10 to-transparent animate-scan" />

      {/* HUD */}
      <div aria-hidden className="absolute right-5 top-28 hidden text-right tag text-foreground/90 md:block lg:right-10 lg:top-32">
        <p>FZ // 001</p><p className="mt-1">35°41′N 139°41′E</p><p className="mt-1 text-primary">SINAL: ESTÁVEL</p>
      </div>
      <div aria-hidden className="absolute bottom-10 right-10 hidden h-40 w-px bg-gradient-to-b from-transparent via-primary to-transparent lg:block animate-drift" />
      <div aria-hidden className="absolute left-10 top-1/2 hidden h-px w-24 bg-primary/60 xl:block" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-28 pt-40 md:pb-16 md:pt-44 lg:px-10 lg:pb-28 lg:pt-48">
        <div className="max-w-2xl">
          <div className="flex min-w-0 items-center gap-3 animate-rise">
            <span className="size-2 shrink-0 bg-signal animate-blink" aria-hidden />
            <Tag className="hidden md:inline">Transmissão estabelecida // FZ-001</Tag>
            <Tag className="md:hidden">Transmissão estabelecida</Tag>
          </div>
          <h1 className="hero-headline mt-6 text-[2.75rem] font-bold uppercase leading-[0.94] tracking-normal min-[375px]:text-5xl min-[480px]:text-6xl md:text-6xl lg:text-8xl xl:text-[7rem] animate-rise [animation-delay:150ms]">
            <span className="block">O futuro</span><span className="block">não segue</span><span className="text-primary animate-glitch inline-block">regras.</span>
          </h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-foreground md:text-lg animate-rise [animation-delay:300ms]">
            Streetwear geek para quem atravessa as fronteiras entre games, tecnologia e cultura urbana.
          </p>
          <div data-hero-actions className="mt-8 flex w-full flex-col gap-3 md:mt-10 md:flex-row animate-rise [animation-delay:450ms]">
            <CtaLink href="#colecoes" event="hero_cta" className="min-h-12 w-full md:w-auto">Explorar coleção</CtaLink>
            <CtaLink href="#manifesto" variant="ghost" event="hero_cta" className="min-h-12 w-full border-foreground/60 bg-background/80 text-foreground backdrop-blur-sm md:w-auto">Conhecer o manifesto</CtaLink>
          </div>
        </div>
      </div>

      <a href="#colecoes" aria-label="Rolar para coleções" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="tag text-foreground/50">Scroll</span>
        <span className="flex h-8 w-5 justify-center border border-foreground/30 pt-1.5"><span className="h-1.5 w-px bg-primary animate-scrolldot" /></span>
      </a>
    </section>
  );
}
