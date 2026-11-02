import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/fz/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de Uso | Fronteira Zero" },
      { name: "description", content: "Termos de uso do site Fronteira Zero." },
      { property: "og:title", content: "Termos de Uso | Fronteira Zero" },
      { property: "og:description", content: "Termos de uso do site Fronteira Zero." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage title="Termos de uso" />,
});
