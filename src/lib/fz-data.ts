// Conteúdo editável da landing Fronteira Zero.
// Itens marcados como PLACEHOLDER devem ser substituídos por dados reais.
import ronin from "@/assets/col-neon-ronin.jpg";
import protocol from "@/assets/col-dark-protocol.jpg";
import arcade from "@/assets/col-arcade.jpg";
import pRonin from "@/assets/p-cyber-ronin.jpg";
import pGhost from "@/assets/p-ghost-signal.jpg";
import pChaos from "@/assets/p-digital-chaos.jpg";
import pZero from "@/assets/p-zero-gravity.jpg";
import gStreet from "@/assets/g-street.jpg";
import gGamer from "@/assets/g-gamer.jpg";
import manifesto from "@/assets/manifesto.jpg";

export const BRAND = {
  name: "FRONTEIRA ZERO",
  tagline: "Streetwear geek para quem atravessa fronteiras.",
  instagram: "[@PERFIL_OFICIAL_DA_MARCA]", // PLACEHOLDER
  instagramUrl: "", // PLACEHOLDER — preencher com a URL real
  email: "[EMAIL_DE_CONTATO]", // PLACEHOLDER
  company: "[RAZÃO SOCIAL • CNPJ]", // PLACEHOLDER
};

export const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Coleções", href: "#colecoes" },
  { label: "Produtos", href: "#produtos" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "FAQ", href: "#faq" },
];

export const COLLECTIONS = [
  { id: "01", name: "NEON RONIN", code: "FZ-NR", img: ronin, alt: "Modelo com camiseta oversized de samurai sob letreiros neon vermelhos",
    desc: "Guerreiros futuristas, estética japonesa e o brilho do neon sobre o asfalto molhado." },
  { id: "02", name: "DARK PROTOCOL", code: "FZ-DP", img: protocol, alt: "Modelo encapuzado iluminado por monitores com código",
    desc: "Cultura hacker, interfaces e distopias. Tecnologia underground em linguagem de rua." },
  { id: "03", name: "ARCADE REBELLION", code: "FZ-AR", img: arcade, alt: "Modelo encostada em fliperamas com camiseta de pixel art",
    desc: "Fliperamas, pixels e nostalgia gamer reprogramados para o agora." },
];

export const PRODUCT_FILTERS = ["ALL", "NEON RONIN", "DARK PROTOCOL", "ARCADE REBELLION", "INDEPENDENT"] as const;
export type ProductFilter = (typeof PRODUCT_FILTERS)[number];
export type ProductUniverse = Exclude<ProductFilter, "ALL">;

type Product = {
  sku: string;
  name: string;
  img: string;
  alt: string;
  universe: ProductUniverse;
  description: string;
};

export const PRODUCTS = [
  { sku: "FZ-T01", name: "Cyber Ronin Tee", img: pRonin, alt: "Camiseta oversized preta com máscara samurai em azul", universe: "NEON RONIN", description: "Uma peça inspirada na estética dos guerreiros samurais e na atmosfera neon das metrópoles futuristas. Identidade urbana com referências à cultura japonesa." },
  { sku: "FZ-T02", name: "Ghost Signal Tee", img: pGhost, alt: "Camiseta oversized grafite com fantasma e ondas de sinal", universe: "DARK PROTOCOL", description: "Inspirada no universo hacker, nos sinais digitais e nas narrativas cyberpunk. Uma proposta visual para quem encontra identidade no lado obscuro da tecnologia." },
  { sku: "FZ-T03", name: "Digital Chaos Tee", img: pChaos, alt: "Camiseta oversized preta com glitch vermelho", universe: "ARCADE REBELLION", description: "Uma combinação de estética glitch, cultura gamer e referências digitais. Inspirada no caos visual dos fliperamas e na nostalgia dos jogos clássicos." },
  { sku: "FZ-T04", name: "Zero Gravity Tee", img: pZero, alt: "Camiseta oversized preta com astronauta em wireframe", universe: "INDEPENDENT", description: "Uma proposta inspirada na exploração espacial, na tecnologia e na sensação de ultrapassar limites. Design conceitual para quem não reconhece fronteiras." },
] satisfies readonly Product[];
export const PRICE_PLACEHOLDER = "R$ —,—"; // PLACEHOLDER
export const SIZES_DEMO = ["P", "M", "G", "GG"];

// Botão flutuante de WhatsApp.
// PLACEHOLDER — troque "number" pelo número real: código do país + DDD + número, só dígitos.
export const WHATSAPP = {
  number: "5511999999999",
  message: "Olá! Vim pelo site da Fronteira Zero e quero saber mais sobre as camisetas.",
};

export function whatsappUrl() {
  const digits = WHATSAPP.number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP.message)}`;
}

export const GALLERY = [
  { img: gStreet, alt: "Skatistas de streetwear sob viaduto à noite", cls: "md:col-span-4 md:row-span-1 aspect-[16/10]" },
  { img: ronin, alt: "Estética cyberpunk japonesa", cls: "md:col-span-2 md:row-span-2 aspect-[3/4] md:aspect-auto" },
  { img: gGamer, alt: "Mãos segurando controle de videogame", cls: "md:col-span-2 aspect-square" },
  { img: manifesto, alt: "Silhueta diante de cidade futurista", cls: "md:col-span-2 aspect-square" },
];

export const FAQ = [
  { q: "Como escolher meu tamanho?", a: "[PLACEHOLDER] Tabela de medidas será publicada junto ao lançamento." },
  { q: "Quais formas de pagamento serão aceitas?", a: "[PLACEHOLDER] Formas de pagamento ainda não definidas." },
  { q: "Qual é o prazo de entrega?", a: "[PLACEHOLDER] Prazos serão informados quando a loja estiver ativa." },
  { q: "Como funcionam as trocas e devoluções?", a: "[PLACEHOLDER] Política de trocas a ser definida pela marca." },
  { q: "Como entrar em contato com o suporte?", a: "[PLACEHOLDER] Canal de contato: [EMAIL_DE_CONTATO]." },
];

// Ponto único para rastreamento futuro (nenhum analytics instalado).
export function track(_event: string, _data?: Record<string, unknown>) {}
