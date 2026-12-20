export type Product={id:string;name:string;category:string;description:string;price:number|null;images:string[];sizes:string[];colors:string[];available:boolean};
// Primeiro lote de cadastro: rascunhos reais, sem preços/estoque inventados.
// Fotos originais identificadas no material enviado: FERG_Short_Breeze_02 a 05.webp;
// _MG_8162, _MG_8165, _MG_8167, _MG_8291 e _MG_8296.jpeg.
// Revisão visual: _MG_8296.jpg corresponde à composição de FERG_Short_Breeze_05.webp
// (mesmo enquadramento, diferença de compressão). Não criar segundo produto por esse arquivo.
// As imagens só serão vinculadas após o envio dos arquivos otimizados ao repositório.
export const products:Product[]=[
{id:"short-breeze",name:"Short Breeze FERG",category:"Shorts",description:"Short Breeze FERG: modelagem soltinha, cintura alta, cós elástico, barra arredondada e bolso lateral com zíper. Tecido leve de poliéster com elastano, forro com elastano e secagem rápida. Outras peças das fotos não estão incluídas. Consulte tamanhos e medidas antes de comprar.",price:null,images:["/images/produtos/short-breeze/FERG_Short_Breeze_01.jpg","/images/produtos/short-breeze/FERG_Short_Breeze_02.jpg","/images/produtos/short-breeze/FERG_Short_Breeze_03.jpg","/images/produtos/short-breeze/FERG_Short_Breeze_04.jpg","/images/produtos/short-breeze/FERG_Short_Breeze_05.jpg"],sizes:["P","M","G"],colors:[],available:false},
{id:"bermuda-feminina",name:"Bermuda Feminina FERG",category:"Bermudas",description:"Bermuda Feminina FERG com cintura alta, modelagem ajustada, bolsos laterais, elástico no cós, alta compressão e zero transparência. Composição: 85% poliamida e 15% elastano. Proteção UV50+. Consulte tamanhos, medidas e disponibilidade. Outras peças das fotografias não estão incluídas.",price:null,images:[],sizes:["P","M","G"],colors:[],available:false},
{id:"short-ferg-fotos-mg",name:"Short FERG — identificação pendente",category:"Shorts",description:"Cadastro provisório das fotografias _MG_8162, _MG_8165, _MG_8167 e _MG_8291. Conferir os modelos antes de liberar a compra. A foto _MG_8296 já foi associada visualmente ao Short Breeze.",price:null,images:[],sizes:["P","M","G"],colors:[],available:false}
];
export const categories=["Todos","Conjuntos","Tops","Leggings","Shorts","Bermudas","Camisetas","Jaquetas","Coletes","Bonés","Acessórios"];
