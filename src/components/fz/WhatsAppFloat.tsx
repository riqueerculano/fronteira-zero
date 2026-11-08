import { useEffect, useRef, useState } from "react";
import { track, whatsappUrl } from "@/lib/fz-data";

// Botão flutuante de WhatsApp no layout do site:
// canto vivo, grade neon, cantos de HUD e rótulo mono revelado no hover.
export function WhatsAppFloat() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [overlapsActions, setOverlapsActions] = useState(false);
  useEffect(() => {
    const checkClearance = () => {
      const actions = document.querySelector("[data-hero-actions]");
      const contact = ref.current;
      if (!actions || !contact) return;
      const a = actions.getBoundingClientRect();
      const b = contact.getBoundingClientRect();
      setOverlapsActions(window.innerWidth < 768 && a.bottom > b.top - 12 && a.top < b.bottom + 12);
    };
    checkClearance();
    window.addEventListener("scroll", checkClearance, { passive: true });
    window.addEventListener("resize", checkClearance);
    return () => {
      window.removeEventListener("scroll", checkClearance);
      window.removeEventListener("resize", checkClearance);
    };
  }, []);
  return (
    <a
      ref={ref}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      onClick={() => track("whatsapp_click")}
      style={{ visibility: overlapsActions ? "hidden" : "visible" }}
      className="whatsapp-float group fixed right-5 z-40 flex items-stretch lg:right-8"
    >
      {/* Rótulo — aparece no hover (desktop) */}
      <span
        aria-hidden
        className="pointer-events-none hidden max-w-0 items-center overflow-hidden whitespace-nowrap border-y border-l border-primary/40 bg-graphite/95 opacity-0 transition-all duration-300 group-hover:max-w-xs group-hover:opacity-100 sm:flex"
      >
        <span className="flex flex-col gap-1 px-4 leading-none">
          <span className="tag text-primary">Falar no</span>
          <span className="tag text-foreground/70">WhatsApp</span>
        </span>
      </span>

      {/* Bloco do ícone */}
      <span className="relative grid size-14 place-items-center border border-primary/45 bg-graphite/90 backdrop-blur-sm transition-all duration-300 group-hover:border-primary group-hover:glow-primary lg:size-16">
        <span aria-hidden className="absolute inset-0 border border-primary/50 animate-hud-pulse" />
        <span aria-hidden className="absolute inset-0 bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Cantos de HUD */}
        <span aria-hidden className="pointer-events-none absolute -inset-1.5">
          <span className="absolute left-0 top-0 size-2 border-l border-t border-primary/70" />
          <span className="absolute right-0 top-0 size-2 border-r border-t border-primary/70" />
          <span className="absolute bottom-0 left-0 size-2 border-b border-l border-primary/70" />
          <span className="absolute bottom-0 right-0 size-2 border-b border-r border-primary/70" />
        </span>

        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
          className="relative size-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground lg:size-8"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      </span>
    </a>
  );
}
