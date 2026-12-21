import {notFound} from "next/navigation";
import type {Metadata} from "next";
import ProductPage from "@/components/product-page";
import {products} from "@/lib/products";
export function generateStaticParams(){return products.map(p=>({slug:p.id}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const p=products.find(x=>x.id===slug);
 return p?{title:`${p.name} | FERG`,description:p.description.slice(0,155),robots:{index:false,follow:false}}:{title:"Produto não encontrado | FERG"};
}
export default async function ProductRoute({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const product=products.find(p=>p.id===slug);if(!product)notFound();return <ProductPage product={product}/>;
}
