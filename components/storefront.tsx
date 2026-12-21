"use client";
import {useMemo,useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight,Instagram,Menu,Search,ShoppingBag,X} from "lucide-react";
import {categories,products,type Product} from "@/lib/products";
import {BRL,CartDrawer,useCart} from "@/components/cart";
const normalize=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR");
function ProductCard({product:p}:{product:Product}){
 const main=p.images[0],alternate=p.images[1]||null;
 return <article className="group min-w-0">
  <Link href={`/produto/${p.id}`} className="block" aria-label={`Ver ${p.name}`}>
   <div className="relative aspect-[4/5] overflow-hidden bg-[#efede8]">
    {main?<><Image src={main} alt={p.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-contain transition-opacity duration-300" loading="lazy"/>
     {alternate&&<Image src={alternate} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="hidden object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block" loading="lazy"/>}
    </>:<div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center"><Image src="/images/brand/ferg-beija-flor-oficial.png" alt="" width={50} height={50} className="opacity-35"/><span className="text-[11px] uppercase tracking-widest text-ink/50">Imagens em preparação</span></div>}
    <span className="absolute bottom-3 left-3 bg-[#FCFBF8]/95 px-3 py-2 text-[10px] uppercase tracking-[.12em] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block">Conhecer peça</span>
   </div>
   <div className="pt-4">
    <p className="text-[10px] uppercase tracking-[.14em] text-blue">{p.category}</p>
    <h3 className="mt-1 min-h-[2.6em] text-[15px] font-medium leading-[1.3] sm:min-h-0 sm:text-base">{p.name}</h3>
    <p className="mt-2 text-sm">{p.price===null?"Valor sob consulta":BRL(p.price)}</p>
    {p.colors.length>1&&<p className="mt-2 text-[11px] text-ink/50">{p.colors.length} opções de cor</p>}
   </div>
  </Link>
 </article>;
}
export default function Storefront(){
 const cart=useCart(),[cartOpen,setCartOpen]=useState(false),[menu,setMenu]=useState(false),[filter,setFilter]=useState("Todos"),[query,setQuery]=useState("");
 const shown=useMemo(()=>products.filter(p=>(filter==="Todos"||p.category===filter)&&(!query.trim()||normalize([p.name,p.category,p.description,...p.colors].join(" ")).includes(normalize(query.trim())))),[filter,query]);
 return <div className="min-h-screen bg-[#FCFBF8] text-ink">
  <div className="bg-ink px-5 py-2 text-center text-[10px] uppercase tracking-[.2em] text-white">FERG · Movimento com consciência</div>
  <header className="sticky top-0 z-30 border-b border-ink/10 bg-[#FCFBF8]/95 backdrop-blur">
   <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-12">
    <button aria-label="Abrir navegação" onClick={()=>setMenu(!menu)} className="flex h-11 w-11 items-center justify-center md:hidden">{menu?<X/>:<Menu/>}</button>
    <nav className="hidden gap-8 text-[11px] uppercase tracking-[.14em] md:flex"><a href="#colecao">Coleção</a><a href="#manifesto">A marca</a></nav>
    <Link href="/" className="flex items-center gap-2"><Image src="/images/brand/ferg-beija-flor-oficial.png" alt="" width={32} height={32}/><Image src="/ferg-logo.svg" alt="FERG" width={104} height={31}/></Link>
    <div className="flex items-center gap-4"><a href="https://www.instagram.com/ferg_movimento/" target="_blank" rel="noopener noreferrer" aria-label="Instagram FERG" className="hidden sm:block"><Instagram size={19}/></a><button onClick={()=>setCartOpen(true)} aria-label={`Abrir sacola com ${cart.count} itens`} className="flex min-h-11 items-center gap-2"><ShoppingBag size={21}/><span className="text-xs tabular-nums">{cart.count}</span></button></div>
   </div>
   {menu&&<nav className="flex flex-col gap-1 border-t border-ink/10 px-5 py-3 text-xs uppercase tracking-widest md:hidden"><a className="py-3" href="#colecao" onClick={()=>setMenu(false)}>Coleção</a><a className="py-3" href="#manifesto" onClick={()=>setMenu(false)}>A marca</a></nav>}
  </header>
  <main>
   <section className="bg-mist" aria-label="Coleção FERG">
    <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[38%_62%]">
     <div className="relative isolate flex flex-col justify-center overflow-hidden px-6 py-14 sm:px-12 lg:py-24 lg:pl-[12%]">
      <Image src="/images/brand/ferg-beija-flor-oficial.png" alt="" aria-hidden="true" width={560} height={560} className="pointer-events-none absolute -right-28 top-1/2 -z-10 h-[340px] w-[340px] -translate-y-1/2 object-contain opacity-[.075] sm:-right-32 sm:h-[460px] sm:w-[460px] lg:-right-36 lg:h-[550px] lg:w-[550px]"/>
      <p className="text-[11px] uppercase tracking-[.22em] text-blue">Nova essência · Coleção FERG</p>
      <h1 className="editorial mt-7 max-w-lg text-[clamp(3.3rem,5.1vw,6.2rem)] leading-[1.03]">Movimento com <em className="font-normal text-blue">consciência.</em></h1>
      <p className="mt-6 max-w-sm text-[15px] leading-7 text-ink/70">Seu movimento. Suas escolhas. Seu tempo.</p>
      <a href="#colecao" className="mt-9 inline-flex min-h-13 w-fit items-center gap-4 border-b border-ink pb-2 text-xs font-semibold uppercase tracking-[.15em]">Descubra a coleção <ArrowRight size={17}/></a>
     </div>
     <div className="relative aspect-[4/3] min-h-[320px] overflow-hidden bg-[#d9ccde] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[670px]">
      <Image src="/images/brand/ferg-campanha-hero.webp" alt="Campanha de moda feminina FERG" fill priority sizes="(max-width: 1024px) 100vw, 62vw" className="object-cover object-center"/>
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent"/>
      <span className="absolute bottom-5 left-6 text-[10px] uppercase tracking-[.2em] text-white">FERG · Para cada movimento</span>
     </div>
    </div>
   </section>
   <div className="border-b border-ink/10 px-5 py-6"><div className="mx-auto grid max-w-[1300px] gap-3 text-center text-[10px] uppercase tracking-[.15em] text-ink/60 sm:grid-cols-3"><span>Moda para acompanhar seu ritmo</span><span>Escolhas com personalidade</span><span>Seu tempo, seu movimento</span></div></div>
   <section id="colecao" className="mx-auto max-w-[1440px] px-5 py-20 md:px-12 md:py-28">
    <div className="flex flex-wrap items-end justify-between gap-7">
     <div><p className="text-[11px] uppercase tracking-[.22em] text-blue">Curadoria FERG</p><h2 className="editorial mt-3 text-[clamp(2.8rem,4vw,4.4rem)]">A coleção</h2><p className="mt-2 text-sm text-ink/50">{shown.length} {shown.length===1?"peça":"peças"}</p></div>
     <label className="flex min-h-12 items-center gap-3 border-b border-ink/30"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} type="search" aria-label="Buscar produtos" placeholder="Encontre sua peça" className="w-48 bg-transparent text-sm outline-none placeholder:text-ink/45 sm:w-60"/></label>
    </div>
    <div className="mt-10 flex gap-6 overflow-x-auto border-b border-ink/10 pb-5" aria-label="Categorias da coleção">
     {categories.filter(c=>c==="Todos"||products.some(p=>p.category===c)).map(c=><button key={c} type="button" aria-pressed={c===filter} onClick={()=>setFilter(c)} className={`min-h-11 shrink-0 border-b-2 text-xs uppercase tracking-[.12em] ${c===filter?"border-ink text-ink":"border-transparent text-ink/55 hover:text-ink"}`}>{c}</button>)}
    </div>
    {shown.length?<div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">{shown.map(p=><ProductCard product={p} key={p.id}/>)}</div>:<div className="py-24 text-center"><h3 className="editorial text-3xl">Nenhuma peça encontrada.</h3><button className="mt-5 border-b border-ink pb-1 text-sm" onClick={()=>{setFilter("Todos");setQuery("")}}>Ver toda a coleção</button></div>}
   </section>
   <section id="manifesto" className="relative overflow-hidden bg-blue px-6 py-24 text-center text-white sm:py-32"><Image src="/images/brand/ferg-beija-flor-oficial.png" alt="" width={74} height={74} className="mx-auto brightness-0 invert"/><p className="mt-8 text-[11px] uppercase tracking-[.2em]">Nossa essência</p><h2 className="editorial mx-auto mt-6 max-w-3xl text-[clamp(3rem,6vw,5rem)] leading-[1.1]">Movimento com consciência.</h2><p className="mt-7 text-base text-white/85">Seu movimento. Suas escolhas. Seu tempo.</p></section>
  </main>
  <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-5 py-12 text-xs text-ink/60 md:px-12"><Link href="/" className="flex items-center gap-2"><Image src="/images/brand/ferg-beija-flor-oficial.png" alt="" width={30} height={30}/><Image src="/ferg-logo.svg" alt="FERG" width={90} height={26}/></Link><span>© {new Date().getFullYear()} FERG. Todos os direitos reservados.</span><a href="https://www.instagram.com/ferg_movimento/" target="_blank" rel="noreferrer">Instagram</a></footer>
  <CartDrawer cart={cart} open={cartOpen} onClose={()=>setCartOpen(false)}/>
 </div>;
}
