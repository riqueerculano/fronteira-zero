import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/fz/LegalPage";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | Fronteira Zero" },
      { name: "description", content: "Política de privacidade da Fronteira Zero." },
      { property: "og:title", content: "Política de Privacidade | Fronteira Zero" },
      { property: "og:description", content: "Política de privacidade da Fronteira Zero." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage title="Política de privacidade" />,
});
