export type Product={id:string;name:string;category:string;description:string;price:number|null;images:string[];sizes:string[];colors:string[];available:boolean};
// Catálogo intencionalmente vazio até validação de imagens, preços e variantes.
// Não publicar peças fictícias ou afirmar disponibilidade sem confirmação.
export const products:Product[]=[];
export const categories=["Todos","Conjuntos","Tops","Leggings","Shorts","Bermudas","Camisetas","Jaquetas","Coletes","Bonés","Acessórios"];
