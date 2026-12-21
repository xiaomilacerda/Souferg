import { origin } from "@/lib/site";
import { pages } from "@/lib/pages";
import { products } from "@/lib/products";
export default function sitemap() {
  return [
    "/",
    ...Object.keys(pages).map((k) => "/" + k),
    ...products.map((p) => "/produto/" + p.id),
  ].map((path) => ({ url: origin + path }));
}
