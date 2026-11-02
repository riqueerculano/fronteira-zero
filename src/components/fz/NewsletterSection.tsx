import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { track } from "@/lib/fz-data";
import { Reveal, Tag } from "./primitives";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Integração futura: substituir por chamada real à plataforma de e-mail marketing.
// Enquanto não houver integração, o formulário NÃO confirma inscrição.
const NEWSLETTER_INTEGRATED = false;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "pending-integration">("idle");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setState("error");
    track("newsletter_submit");
    if (!NEWSLETTER_INTEGRATED) setState("pending-integration");
  }

  return (
    <section id="newsletter" className="relative overflow-hidden border-y bg-graphite py-24 lg:py-32">
      <div aria-hidden className="absolute -right-40 top-1/2 size-[500px] -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <Tag>// 07 — Canal aberto</Tag>
          <h2 className="mt-4 text-4xl font-bold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">Seu próximo drop começa aqui.</h2>
          <p className="mt-5 max-w-md text-muted-foreground">Receba novidades, lançamentos e informações sobre os próximos universos da Fronteira Zero.</p>
        </Reveal>
        <Reveal delay={150} className="self-end">
          <form onSubmit={submit} noValidate className="w-full">
            <label htmlFor="nl-email" className="tag text-foreground/70">Seu e-mail</label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input id="nl-email" type="email" autoComplete="email" value={email}
                onChange={(e) => { setEmail(e.target.value); if (state !== "idle") setState("idle"); }}
                aria-invalid={state === "error"} aria-describedby="nl-msg"
                placeholder="voce@exemplo.com"
                className="min-h-12 flex-1 border border-input bg-background px-4 font-mono text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary aria-[invalid=true]:border-destructive" />
              <button type="submit" className="min-h-12 bg-primary px-6 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-all hover:glow-primary">
                Quero receber
              </button>
            </div>
            <p id="nl-msg" role="status" aria-live="polite" className="mt-3 min-h-5 font-mono text-xs">
              {state === "error" && <span className="text-destructive">Formato de e-mail inválido. Verifique e tente novamente.</span>}
              {state === "pending-integration" && <span className="text-primary">E-mail válido — a inscrição será ativada quando a plataforma de e-mail for conectada.</span>}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Respeitamos sua privacidade. Sem spam. Leia nossa <Link to="/privacidade" className="underline underline-offset-4 hover:text-primary">política de privacidade</Link>.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
