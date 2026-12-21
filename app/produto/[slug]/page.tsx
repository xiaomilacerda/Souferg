import { primary, shortName, description, pictures } from "@/lib/catalog";
import { origin } from "@/lib/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";
import { products } from "@/lib/products";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}
export async function generateMetadata({
  params,
  searchParams,
}: {
  searchParams: Promise<{ cor?: string | string[] }>;
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) return { title: "Produto não encontrado | FERG" };
  const { cor } = await searchParams;
  const selected =
    typeof cor === "string" && p.colors.includes(cor) ? cor : primary(p);
  const title = shortName(p) + " | FERG",
    url = "/produto/" + p.id;
  return {
    title,
    description:
      description(p).length > 158
        ? description(p)
            .slice(0, 156)
            .replace(/\s+\S*$/, "") + "…"
        : description(p),
    alternates: { canonical: url },
    openGraph: {
      title:
        p.colors.length > 1
          ? shortName(p) + " · " + selected + " | FERG"
          : title,
      url:
        selected === primary(p)
          ? url
          : url + "?cor=" + encodeURIComponent(selected),
      description: description(p),
      images: [
        pictures(p, selected)[0] || "/images/brand/ferg-campanha-hero.webp",
      ],
    },
  };
}
export default async function ProductRoute({
  params,
  searchParams,
}: {
  searchParams: Promise<{ cor?: string | string[] }>;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();
  const { cor } = await searchParams;
  const selected =
    typeof cor === "string" && product.colors.includes(cor)
      ? cor
      : primary(product);
  const url = origin + "/produto/" + slug;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: description(product),
        image: pictures(product).map((x) => origin + x),
        url,
        brand: { "@type": "Brand", name: "FERG" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Coleção",
            item: origin + "/#colecao",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: shortName(product),
            item: url,
          },
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
      <ProductPage key={product.id} product={product} initialColor={selected} />
    </>
  );
}
