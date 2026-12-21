"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {Minus,Plus,ShoppingBag,X,ArrowRight,Trash2} from "lucide-react";
import {products,type Product} from "@/lib/products";

export type CartLine={key:string;id:string;size:string;color:string;qty:number;image:string};
export const BRL=(n:number)=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(n);
const keyFor=(id:string,size:string,color:string)=>[id,size,color].join("|");
const cartKey="ferg-cart-v2";
export function useCart(){
 const [items,setItems]=useState<CartLine[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  try{
   const saved=localStorage.getItem(cartKey)||localStorage.getItem("ferg-cart");
   if(saved){const parsed:unknown=JSON.parse(saved);if(Array.isArray(parsed))setItems(parsed.filter((x):x is Record<string,unknown>=>!!x&&typeof x==="object"&&typeof x.id==="string").map(x=>({
    id:String(x.id),size:String(x.size||""),color:String(x.color||""),key:keyFor(String(x.id),String(x.size||""),String(x.color||"")),qty:Math.min(20,Math.max(1,Number(x.qty)||1)),image:typeof x.image==="string"?x.image:""
   })).filter(x=>products.some(p=>p.id===x.id)));}
  }catch{}setReady(true);
 },[]);
 useEffect(()=>{if(ready)localStorage.setItem(cartKey,JSON.stringify(items))},[items,ready]);
 function add(p:Product,size:string,color:string,qty=1,image?:string){
  const key=keyFor(p.id,size,color);
  setItems(previous=>{const old=previous.find(i=>i.key===key);return old?previous.map(i=>i.key===key?{...i,qty:Math.min(20,i.qty+qty)}:i):[...previous,{key,id:p.id,size,color,qty:Math.min(20,qty),image:image||p.images[0]||""}]});
 }
 function adjust(key:string,qty:number){setItems(prev=>prev.map(i=>i.key===key?{...i,qty:Math.min(20,Math.max(0,i.qty+qty))}:i).filter(i=>i.qty>0))}
 function remove(key:string){setItems(prev=>prev.filter(i=>i.key!==key))}
 const lines=items.flatMap(i=>{const product=products.find(p=>p.id===i.id);return product?[{...i,product}]:[]});
 return {items:lines,add,adjust,remove,count:lines.reduce((n,i)=>n+i.qty,0),total:lines.reduce((n,i)=>n+(i.product.price??0)*i.qty,0),hasUnknown:lines.some(i=>i.product.price===null)};
}
export type CartState=ReturnType<typeof useCart>;
const WA="555198777096";
export function openWhatsApp(message:string){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer")}
export function CartDrawer({cart,open,onClose}:{cart:CartState;open:boolean;onClose:()=>void}){
 useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";const close=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()};window.addEventListener("keydown",close);return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",close)}},[open,onClose]);
 if(!open)return null;
 const checkout=()=>{
  if(!cart.items.length)return;
  const detail=cart.items.map(i=>`• ${i.product.name} | Tamanho: ${i.size||"a confirmar"} | Cor: ${i.color||"a confirmar"} | Quantidade: ${i.qty} | ${i.product.price===null?"Preço a confirmar":BRL(i.product.price*i.qty)}`).join("\n");
  openWhatsApp(`Olá! Vim pelo site FERG e gostaria de finalizar este pedido:\n\n${detail}\n\n${cart.hasUnknown?"Subtotal dos itens com preço confirmado":"Subtotal"}: ${BRL(cart.total)}\n\nPor gentileza, confirme disponibilidade, frete e valor final.`);
 };
 return <div className="fixed inset-0 z-[100]">
  <button className="absolute inset-0 bg-black/50" aria-label="Fechar sacola" onClick={onClose}/>
  <aside role="dialog" aria-modal="true" aria-label="Sua sacola FERG" className="absolute right-0 top-0 flex h-full w-full max-w-[480px] flex-col bg-[#FCFBF8] shadow-2xl">
   <div className="flex items-center justify-between border-b border-ink/10 px-5 py-6 sm:px-8"><div><p className="text-[11px] uppercase tracking-[.2em] text-ink/50">Seleção FERG</p><h2 className="editorial mt-1 text-3xl">Sua sacola <span className="text-lg text-ink/50">({cart.count})</span></h2></div><button aria-label="Fechar sacola" className="flex h-11 w-11 items-center justify-center" onClick={onClose}><X size={23}/></button></div>
   <div className="flex-1 overflow-y-auto px-5 sm:px-8">
    {!cart.items.length?<div className="flex h-full flex-col items-center justify-center gap-5 text-center"><ShoppingBag size={38} strokeWidth={1} className="text-blue"/><p className="editorial text-2xl">Sua seleção começa aqui.</p><button className="border-b border-ink pb-1 text-xs uppercase tracking-widest" onClick={onClose}>Explorar coleção</button></div>:
    cart.items.map(i=><div key={i.key} className="flex gap-4 border-b border-ink/10 py-6">
     <Link href={`/produto/${i.product.id}`} onClick={onClose} aria-label={`Ver ${i.product.name}`} className="relative h-[116px] w-[88px] shrink-0 overflow-hidden bg-mist">{(i.image||i.product.images[0])?<Image src={i.image||i.product.images[0]} alt={i.product.name} fill sizes="88px" className="object-contain"/>:<span className="flex h-full items-center justify-center text-xs text-ink/50">FERG</span>}</Link>
     <div className="min-w-0 flex-1">
      <Link href={`/produto/${i.product.id}`} onClick={onClose} className="editorial text-lg leading-5 hover:underline">{i.product.name}</Link>
      <p className="mt-2 text-xs text-ink/60">{i.size?`Tamanho ${i.size}`:"Tamanho único"}{i.color?` · ${i.color}`:""}</p>
      <p className="mt-2 text-sm font-medium">{i.product.price===null?"Valor sob consulta":BRL(i.product.price)}</p>
      <div className="mt-3 flex items-center justify-between">
       <div className="flex items-center border border-ink/20"><button className="flex h-9 w-9 items-center justify-center" aria-label={`Diminuir quantidade de ${i.product.name}`} onClick={()=>cart.adjust(i.key,-1)}><Minus size={14}/></button><span className="min-w-5 text-center text-sm tabular-nums">{i.qty}</span><button className="flex h-9 w-9 items-center justify-center" aria-label={`Aumentar quantidade de ${i.product.name}`} onClick={()=>cart.adjust(i.key,1)}><Plus size={14}/></button></div>
       <button className="flex h-10 w-10 items-center justify-center text-ink/50 hover:text-ink" aria-label={`Remover ${i.product.name}`} onClick={()=>cart.remove(i.key)}><Trash2 size={16}/></button>
      </div>
     </div>
    </div>)}
   </div>
   {!!cart.items.length&&<div className="border-t border-ink/15 bg-[#FCFBF8] px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-6 sm:px-8">
    <div className="flex items-center justify-between gap-3"><span className="text-sm">{cart.hasUnknown?"Subtotal parcial":"Subtotal"}</span><strong className="text-xl tabular-nums">{BRL(cart.total)}</strong></div>
    <p className="mt-2 text-xs leading-5 text-ink/60">Frete, disponibilidade e {cart.hasUnknown?"valores pendentes":"valor final"} serão confirmados antes do pagamento.</p>
    <button onClick={checkout} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 bg-ink px-5 text-xs font-semibold uppercase tracking-[.14em] text-white hover:bg-blue">Finalizar pelo WhatsApp <ArrowRight size={17}/></button>
   </div>}
  </aside>
 </div>;
}