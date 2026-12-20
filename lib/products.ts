export type Product={id:string;name:string;category:string;description:string;price:number|null;images:string[];sizes:string[];colors:string[];available:boolean};
// Primeiro lote de cadastro: rascunhos reais, sem preços/estoque inventados.
// Fotos originais identificadas no material enviado: FERG_Short_Breeze_02 a 05.webp;
// _MG_8162, _MG_8165, _MG_8167, _MG_8291 e _MG_8296.jpeg.
// Revisão visual: _MG_8296.jpg corresponde à composição de FERG_Short_Breeze_05.webp
// (mesmo enquadramento, diferença de compressão). Não criar segundo produto por esse arquivo.
// As imagens só serão vinculadas após o envio dos arquivos otimizados ao repositório.
export const products:Product[]=[
{id:"short-breeze",name:"Short Breeze FERG",category:"Shorts",description:"Short FERG. Consulte a equipe para confirmar composição, cores, tamanhos e disponibilidade.",price:null,images:[],sizes:[],colors:[],available:false},
{id:"short-ferg-fotos-mg",name:"Short FERG — identificação pendente",category:"Shorts",description:"Cadastro provisório das fotografias _MG_8162, _MG_8165, _MG_8167 e _MG_8291. Conferir os modelos antes de liberar a compra. A foto _MG_8296 já foi associada visualmente ao Short Breeze.",price:null,images:[],sizes:[],colors:[],available:false}
];
export const categories=["Todos","Conjuntos","Tops","Leggings","Shorts","Bermudas","Camisetas","Jaquetas","Coletes","Bonés","Acessórios"];
