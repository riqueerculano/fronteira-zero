import hero from "@/assets/hero.jpg";
import { CtaLink, Tag } from "./primitives";

export function HeroSection() {
  return (
    <section id="inicio" className="grain relative flex min-h-[100svh] items-end overflow-hidden lg:items-center">
      <img src={hero} alt="Modelo com camiseta oversized de estampa futurista em beco neon à noite" width={1920} height={1088} fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[72%_center] animate-[rise_1.6s_ease-out_both]" />
      <div aria-hidden className="absolute inset-0 fade-left" />
      <div aria-hidden className="absolute inset-0 fade-bottom" />
      <div aria-hidden className="absolute inset-0 grid-lines opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/10 to-transparent animate-scan" />

      {/* HUD */}
      <div aria-hidden className="absolute right-5 top-24 hidden text-right tag text-foreground/60 md:block lg:right-10 lg:top-28">
        <p>FZ // 001</p><p className="mt-1">23°33′S 46°38′W</p><p className="mt-1 text-primary">SINAL: ESTÁVEL</p>
      </div>
      <div aria-hidden className="absolute bottom-10 right-10 hidden h-40 w-px bg-gradient-to-b from-transparent via-primary to-transparent lg:block animate-drift" />
      <div aria-hidden className="absolute left-10 top-1/2 hidden h-px w-24 bg-primary/60 xl:block" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-24 pt-32 lg:px-10 lg:pb-0">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 animate-rise">
            <span className="size-2 bg-signal animate-blink" aria-hidden />
            <Tag>Transmissão estabelecida // FZ-001</Tag>
          </div>
          <h1 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-bold uppercase leading-[0.86] animate-rise [animation-delay:150ms]">
            O futuro<br />não segue <span className="text-primary animate-glitch inline-block">regras.</span>
          </h1>
          <p className="mt-7 max-w-md text-base text-foreground/80 sm:text-lg animate-rise [animation-delay:300ms]">
            Streetwear geek para quem atravessa as fronteiras entre games, tecnologia e cultura urbana.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row animate-rise [animation-delay:450ms]">
            <CtaLink href="#colecoes" event="hero_cta">Explorar coleção</CtaLink>
            <CtaLink href="#manifesto" variant="ghost" event="hero_cta">Conhecer o manifesto</CtaLink>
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
