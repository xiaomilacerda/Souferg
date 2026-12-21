"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {ArrowLeft,ArrowRight,Check,ChevronLeft,ChevronRight,Maximize2,Minus,Plus,X,ShoppingBag,ZoomIn} from "lucide-react";
import {type Product} from "@/lib/products";
import {BRL,CartDrawer,useCart,openWhatsApp} from "@/components/cart";

function ProductGallery({product,pictures,active,setActive}:{product:Product;pictures:string[];active:number;setActive:(i:number)=>void}){
 const [lightbox,setLightbox]=useState(false),[zoom,setZoom]=useState(1),[offset,setOffset]=useState({x:0,y:0});
 const touch=useRef<{distance:number;x:number;y:number;startX:number;startY:number}|null>(null);
 const select=(i:number)=>{setActive((i+pictures.length)%pictures.length);setZoom(1);setOffset({x:0,y:0})};
 useEffect(()=>{if(!lightbox)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setLightbox(false);if(e.key==="ArrowRight")select(active+1);if(e.key==="ArrowLeft")select(active-1)};window.addEventListener("keydown",key);return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",key)}},[lightbox,active]);
 const onStart=(e:React.TouchEvent)=>{if(e.touches.length===2){const a=e.touches[0],b=e.touches[1];touch.current={distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),x:zoom,y:0,startX:a.clientX,startY:a.clientY}}else if(e.touches.length===1){touch.current={distance:0,x:offset.x,y:offset.y,startX:e.touches[0].clientX,startY:e.touches[0].clientY}}};
 const onMove=(e:React.TouchEvent)=>{if(!touch.current)return;if(e.touches.length===2&&touch.current.distance){const a=e.touches[0],b=e.touches[1];setZoom(Math.max(1,Math.min(4,touch.current.x*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/touch.current.distance)))}else if(e.touches.length===1&&zoom>1){setOffset({x:touch.current.x+(e.touches[0].clientX-touch.current.startX),y:touch.current.y+(e.touches[0].clientY-touch.current.startY)})}};
 const onEnd=(e:React.TouchEvent)=>{if(!touch.current)return;if(e.touches.length===0){if(zoom<=1&&touch.current.distance===0){const dx=e.changedTouches[0]?.clientX-touch.current.startX;if(dx&&Math.abs(dx)>65&&pictures.length>1)select(active+(dx<0?1:-1))}touch.current=null;if(zoom<=1)setOffset({x:0,y:0})}};
 if(!pictures.length)return <div className="flex aspect-[4/5] items-center justify-center bg-mist text-sm text-ink/50">Fotografias em preparação</div>;
 return <>
  <div className="relative w-full overflow-hidden bg-mist">
   <button className="group relative block aspect-[4/5] w-full cursor-zoom-in" onClick={()=>setLightbox(true)} aria-label={`Ampliar foto ${active+1} de ${pictures.length} de ${product.name}`}>
    <Image src={pictures[active]} alt={`${product.name} — fotografia ${active+1} de ${pictures.length}`} fill sizes="(max-width: 768px) 100vw, 56vw" priority className="object-contain transition-transform duration-300 group-hover:scale-[1.015]"/>
    <span className="absolute bottom-4 right-4 flex h-11 items-center gap-2 bg-white/95 px-4 text-xs shadow-sm"><Maximize2 size={15}/> Ampliar</span>
   </button>
   {pictures.length>1&&<><button onClick={()=>select(active-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 shadow-sm"><ChevronLeft size={22}/></button><button onClick={()=>select(active+1)} aria-label="Próxima foto" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 shadow-sm"><ChevronRight size={22}/></button></>}
   <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-xs tabular-nums">{active+1} / {pictures.length}</span>
  </div>
  {pictures.length>1&&<div className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Fotografias disponíveis">{pictures.map((src,i)=><button key={src} aria-label={`Ver foto ${i+1}`} aria-pressed={i===active} onClick={()=>select(i)} className={`relative h-24 w-[76px] shrink-0 overflow-hidden border-2 bg-mist ${i===active?"border-ink":"border-transparent"}`}><Image src={src} alt="" fill sizes="76px" className="object-contain"/></button>)}</div>}
  {lightbox&&<div className="fixed inset-0 z-[120] flex flex-col bg-[#FCFBF8]" role="dialog" aria-modal="true" aria-label={`Ampliação das fotos de ${product.name}`}>
   <div className="flex min-h-[60px] items-center justify-between border-b border-ink/10 px-5"><span className="max-w-[65vw] truncate text-xs uppercase tracking-widest">{product.name} · {active+1}/{pictures.length}</span><button aria-label="Fechar ampliação" onClick={()=>setLightbox(false)} className="flex h-11 w-11 items-center justify-center"><X size={23}/></button></div>
   <div className="relative min-h-0 flex-1 overflow-hidden" onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd} style={{touchAction:"none"}}>
    <div className="relative h-full w-full" style={{transform:`translate(${offset.x}px,${offset.y}px) scale(${zoom})`,transition:touch.current?"none":"transform .2s ease"}} onDoubleClick={()=>{setZoom(zoom===1?2.5:1);setOffset({x:0,y:0})}}>
     <Image src={pictures[active]} alt={`${product.name} — foto ampliada ${active+1}`} fill sizes="100vw" quality={90} className="object-contain" priority/>
    </div>
    {pictures.length>1&&zoom===1&&<><button onClick={()=>select(active-1)} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/90" aria-label="Foto anterior"><ChevronLeft/></button><button onClick={()=>select(active+1)} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/90" aria-label="Próxima foto"><ChevronRight/></button></>}
   </div>
   <div className="flex min-h-16 items-center justify-center gap-5 border-t border-ink/10"><button onClick={()=>{setZoom(Math.max(1,zoom-.5));if(zoom<=1.5)setOffset({x:0,y:0})}} aria-label="Reduzir zoom" className="flex h-11 w-11 items-center justify-center"><Minus/></button><span className="w-16 text-center text-sm tabular-nums">{Math.round(zoom*100)}%</span><button onClick={()=>setZoom(Math.min(4,zoom+.5))} aria-label="Ampliar zoom" className="flex h-11 w-11 items-center justify-center"><ZoomIn/></button></div>
  </div>}
 </>;
}
export default function ProductPage({product}:{product:Product}){
 const cart=useCart(),[open,setOpen]=useState(false),[active,setActive]=useState(0),[size,setSize]=useState(""),[color,setColor]=useState(""),[quantity,setQuantity]=useState(1),[error,setError]=useState("");
 const visiblePictures=color&&product.imagesByColor?.[color]?.length?product.imagesByColor[color]:product.images;
 const add=()=>{if(product.sizes.length&&!size){setError("Selecione um tamanho.");return}if(product.colors.length&&!color){setError("Selecione uma cor.");return}cart.add(product,size,color,quantity,visiblePictures[active]||visiblePictures[0]);setError("");setOpen(true)};
 return <div className="min-h-screen bg-[#FCFBF8] text-ink">
  <div className="border-b border-ink/10 bg-ink py-2 text-center text-[10px] uppercase tracking-[.2em] text-white">FERG · Movimento com consciência</div>
  <header className="sticky top-0 z-30 border-b border-ink/10 bg-[#FCFBF8]/95 backdrop-blur"><div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-12"><Link href="/#colecao" className="flex min-h-11 items-center gap-2 text-xs uppercase tracking-wider"><ArrowLeft size={18}/> <span className="hidden sm:inline">Voltar à coleção</span><span className="sm:hidden">Coleção</span></Link><Link href="/" className="flex items-center gap-2"><Image src="/images/brand/ferg-beija-flor-oficial.png" width={30} height={30} alt=""/><Image src="/ferg-logo.svg" width={95} height={27} alt="FERG"/></Link><button aria-label={`Abrir sacola com ${cart.count} itens`} className="flex min-h-11 items-center gap-2" onClick={()=>setOpen(true)}><ShoppingBag size={21}/><span className="text-xs">{cart.count}</span></button></div></header>
  <main className="mx-auto max-w-[1440px] px-0 pb-24 md:px-12 md:pt-10">
   <nav aria-label="Caminho do produto" className="hidden pb-7 text-xs text-ink/55 md:block"><Link href="/">Início</Link><span className="mx-2">/</span><Link href="/#colecao">Coleção</Link><span className="mx-2">/</span>{product.category}</nav>
   <div className="grid items-start md:grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)] md:gap-12 lg:gap-20">
    <div className="min-w-0"><ProductGallery product={product} pictures={visiblePictures} active={active} setActive={setActive}/></div>
    <div className="min-w-0 px-5 pt-8 sm:px-8 md:sticky md:top-28 md:px-0 md:pt-3">
     <p className="text-[11px] uppercase tracking-[.2em] text-blue">{product.category} · FERG</p>
     <h1 className="editorial mt-3 text-[clamp(2rem,3.2vw,3.4rem)] leading-[1.1]">{product.name}</h1>
     <p className="mt-5 text-xl">{product.price===null?"Preço sob consulta":BRL(product.price)}</p>
     <div className="mt-9 h-px bg-ink/10"/>
     {!!product.colors.length&&<fieldset className="mt-7"><legend className="text-xs font-semibold uppercase tracking-[.12em]">Cor {color&&<span className="ml-1 font-normal normal-case tracking-normal text-ink/60">— {color}</span>}</legend><div className="mt-3 flex flex-wrap gap-2">{product.colors.map(c=><button key={c} type="button" onClick={()=>{setColor(c);setActive(0);setError("")}} aria-pressed={c===color} className={`min-h-11 border px-4 text-sm ${c===color?"border-ink bg-ink text-white":"border-ink/20 hover:border-ink"}`}>{c}</button>)}</div></fieldset>}
     {!!product.sizes.length&&<fieldset className="mt-7"><legend className="text-xs font-semibold uppercase tracking-[.12em]">Tamanho {size&&<span className="ml-1 font-normal normal-case tracking-normal text-ink/60">— {size}</span>}</legend><div className="mt-3 flex gap-2">{product.sizes.map(s=><button key={s} type="button" aria-pressed={s===size} onClick={()=>{setSize(s);setError("")}} className={`flex h-12 min-w-12 items-center justify-center border text-sm ${s===size?"border-ink bg-ink text-white":"border-ink/20 hover:border-ink"}`}>{s}</button>)}</div></fieldset>}
     <div className="mt-7 flex items-center justify-between border-t border-ink/10 pt-6"><span className="text-xs font-semibold uppercase tracking-widest">Quantidade</span><div className="flex items-center border border-ink/25"><button onClick={()=>setQuantity(Math.max(1,quantity-1))} className="flex h-11 w-11 items-center justify-center" aria-label="Diminuir quantidade"><Minus size={17}/></button><span className="min-w-8 text-center text-sm tabular-nums">{quantity}</span><button onClick={()=>setQuantity(Math.min(20,quantity+1))} className="flex h-11 w-11 items-center justify-center" aria-label="Aumentar quantidade"><Plus size={17}/></button></div></div>
     {error&&<p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
     <button onClick={add} className="mt-6 flex min-h-14 w-full items-center justify-center gap-3 bg-ink px-6 text-xs font-semibold uppercase tracking-[.15em] text-white hover:bg-blue">Adicionar à sacola <ShoppingBag size={18}/></button>
     <button onClick={()=>openWhatsApp(`Olá! Gostaria de consultar ${product.name}. Tamanho: ${size||"a confirmar"}. Cor: ${color||"a confirmar"}. Quantidade: ${quantity}. ${product.price===null?"Preço sob consulta":`Preço anunciado: ${BRL(product.price)}.`} Por favor, confirme a disponibilidade e frete.`)} className="mt-3 min-h-12 w-full border border-ink/20 text-xs font-medium uppercase tracking-widest hover:border-ink">Consultar pelo WhatsApp</button>
     <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-ink/60"><Check size={16} className="mt-0.5 shrink-0"/> Tamanhos, cores e disponibilidade confirmados pelo atendimento antes do pagamento.</p>
     <div className="mt-10 border-t border-ink/15 pt-6"><h2 className="editorial text-2xl">Sobre a peça</h2><p className="mt-4 text-[15px] leading-7 text-ink/75">{product.description}</p></div>
    </div>
   </div>
  </main>
  <CartDrawer cart={cart} open={open} onClose={()=>setOpen(false)}/>
 </div>;
}
