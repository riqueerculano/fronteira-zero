import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/fz/Header";
import { HeroSection } from "@/components/fz/HeroSection";
import { CollectionsSection } from "@/components/fz/CollectionsSection";
import { FeaturedProducts } from "@/components/fz/FeaturedProducts";
import { BrandManifesto } from "@/components/fz/BrandManifesto";
import { BrandDifferentials } from "@/components/fz/BrandDifferentials";
import { CommunityGallery } from "@/components/fz/CommunityGallery";
import { NewsletterSection } from "@/components/fz/NewsletterSection";
import { FAQSection } from "@/components/fz/FAQSection";
import { FinalCTA } from "@/components/fz/FinalCTA";
import { Footer } from "@/components/fz/Footer";
import { WhatsAppFloat } from "@/components/fz/WhatsAppFloat";

const TITLE = "Fronteira Zero | Streetwear Geek e Cultura Futurista";
const DESC = "Explore a Fronteira Zero, uma proposta de streetwear geek inspirada em games, anime, tecnologia e cultura cyberpunk.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CollectionsSection />
        <FeaturedProducts />
        <BrandManifesto />
        <BrandDifferentials />
        <CommunityGallery />
        <NewsletterSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
