import { Link } from "@tanstack/react-router";

export function LegalPage({ title }: { title: string }) {
  return (
    <main className="grid-lines min-h-screen px-5 py-24">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="tag text-primary">← Voltar</Link>
        <h1 className="mt-8 text-5xl font-bold uppercase">{title}</h1>
        <p className="mt-6 font-mono text-sm text-muted-foreground">
          [PLACEHOLDER] Este documento ainda não foi redigido pela marca. Substitua este texto pela versão oficial antes da publicação.
        </p>
      </div>
    </main>
  );
}
