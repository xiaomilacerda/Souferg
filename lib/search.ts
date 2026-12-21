import { type Product } from "./products";
import { description, primary, swatches } from "./catalog";

const aliases: Record<string, string> = {
  branca: "branco",
  brancas: "branco",
  brancos: "branco",
  preta: "preto",
  pretas: "preto",
  pretos: "preto",
  azuis: "azul",
  leggings: "legging",
  bones: "bone",
  shorts: "short",
  clara: "claro",
  camisetas: "camiseta",
  tops: "top",
  bermudas: "bermuda",
  faixas: "faixa",
  recorte: "recortes",
};
const tokens = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        word && !["a", "e", "de", "da", "do", "com", "em"].includes(word),
    )
    .map((word) => (Object.hasOwn(aliases, word) ? aliases[word] : word));
const palette = new Set(tokens(Object.keys(swatches).join(" ")));
export function searchProducts(
  products: Product[],
  query: string,
  category: string,
) {
  const terms = tokens(query);
  const colors = terms.filter((word) => palette.has(word));
  const words = terms.filter((word) => !palette.has(word));
  return products
    .flatMap((p) => {
      if (category !== "Todos" && p.category !== category) return [];
      const color = colors.length
        ? p.colors.find((c) => colors.every((word) => tokens(c).includes(word)))
        : primary(p);
      if (!color) return [];
      const names = tokens(p.name + " " + p.category),
        details = tokens(description(p));
      const matches = (list: string[], word: string) =>
        list.some((t) => t.startsWith(word));
      if (!words.every((w) => matches(names, w) || matches(details, w)))
        return [];
      const score =
        words.filter((w) => matches(names, w)).length * 2 +
        Number(words.length > 0 && tokens(p.category).includes(words[0]));
      return [{ p, color, score }];
    })
    .sort((a, b) => b.score - a.score);
}
