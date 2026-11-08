import { Link } from "@tanstack/react-router";
import { BRAND, NAV } from "@/lib/fz-data";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="font-display text-3xl font-bold">FRONTEIRA<span className="text-primary">/</span>ZERO</p>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{BRAND.tagline}</p>
        </div>
        <nav aria-label="Rodapé" className="lg:col-span-2">
          <p className="tag text-foreground/50">Navegar</p>
          <ul className="mt-4 space-y-2 text-sm">{NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-primary">{n.label}</a></li>)}</ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="tag text-foreground/50">Contato</p>
          <ul className="mt-4 space-y-2 font-mono text-sm text-muted-foreground">
            <li>{BRAND.instagram}</li><li>{BRAND.email}</li><li>{BRAND.company}</li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="tag text-foreground/50">Legal</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/privacidade" className="hover:text-primary">Política de privacidade</Link></li>
            <li><Link to="/termos" className="hover:text-primary">Termos de uso</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-2 px-5 py-6 tag text-muted-foreground sm:flex-row sm:pr-24 lg:px-10 lg:pr-28">
          <span>© {new Date().getFullYear()} Fronteira Zero. Todos os direitos reservados.</span>
          <span>FZ // SINAL ENCERRADO</span>
        </div>
      </div>
    </footer>
  );
}
