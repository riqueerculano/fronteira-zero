import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/fz-data";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e?.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); } },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("tag text-primary", className)}>{children}</span>;
}

type BtnProps = { href: string; children: ReactNode; variant?: "solid" | "ghost"; event?: string; className?: string };
export function CtaLink({ href, children, variant = "solid", event = "cta_click", className }: BtnProps) {
  return (
    <a
      href={href}
      onClick={() => track(event, { href })}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 px-6 font-mono text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300",
        variant === "solid"
          ? "bg-primary text-primary-foreground hover:glow-primary hover:-translate-y-0.5"
          : "border border-foreground/30 text-foreground hover:border-primary hover:text-primary",
        className,
      )}
    >
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}

export function SectionHead({ tag, title, sub, className }: { tag: string; title: string; sub?: string; className?: string }) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Tag>{tag}</Tag>
      <h2 className="mt-4 text-4xl font-bold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">{title}</h2>
      {sub && <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
