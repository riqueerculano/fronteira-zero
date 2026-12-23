import { createFileRoute, notFound } from "@tanstack/react-router";
import { Footer } from "@/components/fz/Footer";
import { Header } from "@/components/fz/Header";
import { ProductDetail } from "@/components/fz/ProductDetail";
import { WhatsAppFloat } from "@/components/fz/WhatsAppFloat";
import { PRODUCTS } from "@/lib/fz-data";

export const Route = createFileRoute("/produtos/$sku")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((item) => item.sku === params.sku);

    if (!product) {
      throw notFound();
    }

    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.product.name} | Fronteira Zero`
          : "Produto | Fronteira Zero",
      },
      {
        name: "description",
        content: loaderData
          ? loaderData.product.description
          : "Conheça os produtos conceituais da Fronteira Zero.",
      },
      { property: "og:type", content: "product" },
    ],
  }),
  component: ProductRoute,
});

function ProductRoute() {
  const { product } = Route.useLoaderData();

  return (
    <>
      <Header />
      <ProductDetail product={product} />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
