import { products, type Product } from "./products";
export const contact = (message: string) =>
  "https://wa.me/555198777096?text=" + encodeURIComponent(message);
export const social = "https://www.instagram.com/ferg_movimento/";
export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const shortName = (p: Product) =>
  p.name.replace(" Feminina", "").replace(" Feminino", "").replace(" FERG", "");
export const swatches: Record<string, string> = {
  "Cinza-lavanda": "#9f99ae",
  Preto: "#242424",
  Branco: "#fff",
  Bege: "#d1af89",
  "Verde oliva": "#7f805e",
  "Azul claro": "#a4c6e3",
  Azul: "#6d84a6",
};
// Indices follow the original, unmodified photographic inventory. No fallback across colors.
const order: Record<string, Record<string, number[]>> = {
  "bone-ferg": { Azul: [1, 2], Branco: [3, 4] },
  "camiseta-recortes": { Branco: [4, 6, 5, 7, 8], Bege: [1, 2, 3] },
  "colete-acqua-block": { Bege: [1, 4, 3, 2] },
  "camiseta-alongada-preta": { Preto: [3, 4, 1, 2] },
  "short-saia": { "Verde oliva": [1, 2, 4, 3] },
  "conjunto-top-legging": {
    "Cinza-lavanda": [1, 3, 2],
    Azul: [4],
    Preto: [6, 5],
  },
  "legging-feminina": { "Cinza-lavanda": [3, 4, 5], Preto: [2, 1] },
  "jaqueta-feminina": { Preto: [2, 4, 3, 1] },
  "top-alcas-finas": {
    "Verde oliva": [1, 2],
    "Cinza-lavanda": [3],
    "Azul claro": [6, 5],
  },
  "short-breeze": { Branco: [2, 3, 4, 1, 5] },
  "bermuda-feminina": { "Azul claro": [3, 2, 1, 4] },
};
export const primary = (p: Product) =>
  Object.keys(order[p.id] || {})[0] || p.colors[0];
export const pictures = (p: Product, color = primary(p)) =>
  p.imagesByColor?.[color] ||
  order[p.id]?.[color]?.map((n) => p.images[n - 1]).filter(Boolean) ||
  [];
const views: Record<string, string[]> = {
  "camiseta-recortes": [
    "recorte lateral",
    "costas",
    "barra",
    "frente",
    "costas",
    "costas em três quartos",
    "frente com short",
    "costas com short",
  ],
  "colete-acqua-block": ["frente", "bolsos", "costas", "perfil"],
  "camiseta-alongada-preta": ["peito", "costas", "frente", "costas"],
  "short-saia": ["frente", "costas", "acabamento", "barra"],
  "conjunto-top-legging": [
    "frente",
    "perfil",
    "costas",
    "com jaqueta",
    "perfil",
    "frente ao ar livre",
  ],
  "legging-feminina": [
    "costas ao ar livre",
    "frente ao ar livre",
    "frente",
    "perfil",
    "costas",
  ],
  "jaqueta-feminina": ["aberta", "gola e zíper", "punhos", "costas"],
  "top-alcas-finas": [
    "frente",
    "costas",
    "frente",
    "costas",
    "perfil",
    "alças",
  ],
  "short-breeze": [
    "com camiseta",
    "frente",
    "perfil",
    "costas",
    "costas com camiseta",
  ],
  "bermuda-feminina": [
    "frente em três quartos",
    "costas",
    "frente",
    "vista inteira",
  ],
  "bone-ferg": [
    "frente com beija-flor bordado",
    "perfil e aba",
    "aba curva",
    "detalhe do beija-flor",
  ],
  "faixa-cabelo-ferg": ["detalhe da faixa", "faixa em uso"],
};
export const alt = (p: Product, c: string, src: string) =>
  [shortName(p), c, views[p.id]?.[p.images.indexOf(src)]]
    .filter(Boolean)
    .join(" · ");
export const findProduct = (id: string) => products.find((p) => p.id === id);
export const description = (p: Product) =>
  p.description.split(/ Consulte| Outras peças/)[0];
// A segunda foto só substitui a capa se tiver ângulo e proporção compatíveis.
export function preview(p: Product, color: string) {
  const [cover, next] = pictures(p, color);
  const hover =
    [
      "camiseta-recortes",
      "colete-acqua-block",
      "camiseta-alongada-preta",
      "short-saia",
      "jaqueta-feminina",
      "short-breeze",
      "bermuda-feminina",
    ].includes(p.id) ||
    (p.id === "legging-feminina" && color === "Cinza-lavanda") ||
    (p.id === "bone-ferg" && color === "Branco");
  return { cover, alternate: hover ? next : undefined };
}
export const related: Record<string, string[]> = {
  "camiseta-alongada-preta": ["legging-feminina", "bone-ferg"],
  "jaqueta-feminina": ["conjunto-top-legging", "legging-feminina"],
  "bone-ferg": ["jaqueta-feminina", "top-alcas-finas"],
  "faixa-cabelo-ferg": ["top-alcas-finas", "bermuda-feminina"],
  "short-saia": ["top-alcas-finas", "camiseta-recortes"],
  "top-alcas-finas": ["short-saia", "bermuda-feminina"],
  "camiseta-recortes": ["short-breeze", "short-saia"],
  "short-breeze": ["camiseta-recortes", "colete-acqua-block"],
  "bermuda-feminina": ["top-alcas-finas", "faixa-cabelo-ferg"],
  "colete-acqua-block": ["short-breeze", "camiseta-recortes"],
  "legging-feminina": ["camiseta-alongada-preta", "jaqueta-feminina"],
  "conjunto-top-legging": ["jaqueta-feminina", "faixa-cabelo-ferg"],
};

export const swatch = (p: Product, color: string) =>
  p.id === "conjunto-top-legging" && color === "Azul" ? "#28334a" : swatches[color];

// Preserve selections from older links and saved bags.
export const catalogColor = (color: string) =>
  /^azul[- ]marinho$/i.test(color) ? "Azul" : color;

export const selectedColor = (p: Product, value: unknown) => {
  const color = typeof value === "string" ? catalogColor(value) : "";
  return p.colors.includes(color) ? color : primary(p);
};
