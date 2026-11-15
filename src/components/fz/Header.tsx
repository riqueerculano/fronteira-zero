import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { BRAND, NAV, track } from "@/lib/fz-data";
import { cn } from "@/lib/utils";
import { CtaLink } from "./primitives";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500 md:border-b md:bg-background/95 md:backdrop-blur-md", scrolled || open ? "bg-background border-b" : "bg-transparent")}>
      <div className="mx-auto grid h-16 max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-5 sm:flex sm:justify-between sm:gap-5 lg:h-20 lg:px-10">
        <a href="#inicio" className="min-w-0 whitespace-nowrap font-display text-sm font-bold tracking-normal min-[375px]:text-base sm:text-lg" aria-label={`${BRAND.name} — início`}>
          FRONTEIRA<span className="text-primary">/</span>ZERO
        </a>
        <nav aria-label="Principal" className="hidden shrink-0 md:block">
          <ul className="flex gap-3 lg:gap-8">
            {NAV.map((n) => (
              <li key={n.href} className={n.href === "#inicio" ? "hidden lg:block" : undefined}>
                <a href={n.href} onClick={() => track("nav_click", { href: n.href })} className="tag text-foreground/70 transition-colors hover:text-primary">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-0 sm:gap-1">
          <a href="#produtos" aria-label="Buscar produtos" className="hidden size-11 place-items-center text-foreground/80 hover:text-primary min-[400px]:grid md:hidden lg:grid"><Search className="size-5" /></a>
          <a href="#produtos" aria-label="Sacola (em breve)" className="grid size-11 place-items-center text-foreground/80 hover:text-primary"><ShoppingBag className="size-5" /></a>
          <CtaLink href="#colecoes" className="ml-3 hidden min-h-10 px-4 md:inline-flex">Explorar drop</CtaLink>
          <Button type="button" variant="ghost" size="icon" className="grid size-11 rounded-none place-items-center hover:bg-primary/10 hover:text-primary md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Menu mobile" className="grid-lines h-[calc(100dvh-4rem)] border-t bg-background px-5 py-10 md:hidden">
          <ul className="space-y-2">
            {NAV.map((n, i) => (
              <li key={n.href} className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <a href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-3 font-display text-4xl font-bold uppercase">
                  <span className="tag text-primary">0{i + 1}</span>{n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10" onClick={() => setOpen(false)}><CtaLink href="#colecoes" className="w-full">Explorar drop</CtaLink></div>
        </nav>
      )}
    </header>
  );
}
