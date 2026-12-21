"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Ruler, Truck, RefreshCcw } from "lucide-react";
import { categories, products } from "@/lib/products";
import { Card } from "./card";
import { brl } from "@/lib/catalog";
import { searchProducts } from "@/lib/search";
export default function Storefront() {
  const [query, q] = useState(""),
    [filter, f] = useState("Todos");
  function change(cat: string, search: string) {
    f(cat);
    q(search);
    const u = new URL(location.href);
    for (const [k, v] of [
      ["categoria", cat === "Todos" ? "" : cat],
      ["busca", search],
    ])
      if (v) u.searchParams.set(k, v);
      else u.searchParams.delete(k);
    u.hash = "colecao";
    history.replaceState(null, "", u);
  }
  useEffect(() => {
    const read = () => {
      const u = new URL(location.href),
        cat = u.searchParams.get("categoria") || "Todos";
      f(categories.includes(cat) ? cat : "Todos");
      q(u.searchParams.get("busca") || "");
    };
    read();
    const navigate = () => {
      if (location.hash === "#selecao") location.replace("#colecao");
      if (location.hash === "#busca") document.getElementById("busca")?.focus();
    };
    navigate();
    window.addEventListener("hashchange", navigate);
    window.addEventListener("popstate", read);
    try {
      const last = sessionStorage.getItem("ferg-last");
      if (last) {
        sessionStorage.removeItem("ferg-last");
        if (location.hash === "#colecao")
          requestAnimationFrame(() => {
            const target = document
              .getElementById("card-" + last)
              ?.querySelector("a");
            if (target) {
              target.focus({ preventScroll: true });
              target.scrollIntoView({ block: "center", behavior: "instant" });
            }
          });
      }
    } catch {}
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);
  const shown = searchProducts(products, query, filter);
  const clear = () => {
    change("Todos", "");
    document.getElementById("busca")?.focus();
  };
  return (
    <main>
      <section className="hero bg-mist">
        <div className="heroText">
          <Image
            src="/images/brand/ferg-beija-flor-oficial.png"
            width={550}
            height={550}
            alt=""
            className="bird"
          />
          <p className="eyebrow">Nova essência · Coleção FERG</p>
          <h1 className="editorial my-5">
            Movimento com <em className="text-[#586f91]">consciência.</em>
          </h1>
          <p className="text-[15px]">
            Seu movimento. Suas escolhas. Seu tempo.
          </p>
          <a href="#colecao" className="action mt-6">
            Descubra a coleção <ArrowRight size={17} />
          </a>
        </div>
        <div className="campaign">
          <Image
            priority
            src="/images/brand/ferg-campanha-hero.webp"
            alt="Cinco mulheres com tops e leggings da coleção Nova essência"
            fill
            sizes="(max-width:1100px) 100vw, 62vw"
            className="object-cover"
          />
        </div>
      </section>
      <div className="services">
        <Link href="/guia-de-medidas">
          <Ruler />
          Guia de medidas
        </Link>
        <Link href="/entregas">
          <Truck />
          Entregas
        </Link>
        <Link href="/trocas">
          <RefreshCcw />
          Trocas
        </Link>
      </div>
      <section id="colecao" className="wrap section border-t border-black/10">
        <div className="flex flex-wrap justify-between items-center gap-5">
          <h2 className="title !mb-0">A coleção</h2>
          <label className="flex items-center gap-3 border-b border-black/40 w-full sm:w-72">
            <Search size={19} />
            <input
              id="busca"
              autoComplete="off"
              type="search"
              className="min-w-0 w-full bg-transparent py-3"
              aria-label="Buscar produtos"
              placeholder="Buscar peça ou cor"
              value={query}
              onChange={(e) => change(filter, e.target.value)}
            />
          </label>
        </div>
        <div className="flex justify-between items-center gap-2 flex-wrap mt-6">
          <label className="text-sm">
            Filtrar por{" "}
            <select
              className="bg-transparent border-b border-black/30 p-2 min-h-11"
              value={filter}
              onChange={(e) => change(e.target.value, query)}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="text-sm flex gap-4 items-center" aria-live="polite">
            {shown.length} {shown.length === 1 ? "peça" : "peças"}
            {(filter !== "Todos" || query) && (
              <button onClick={clear} className="underline min-h-11">
                Limpar
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 min-[1101px]:grid-cols-4 gap-x-3 md:gap-x-5 xl:gap-x-6 gap-y-7 md:gap-y-9 mt-7">
          {shown.map(({ p, color }) => (
            <Card key={p.id} p={p} color={color} />
          ))}
        </div>
        {!shown.length && (
          <p className="py-10">
            Não encontramos essa combinação. Tente só o nome da peça ou veja
            todas as cores.
            <br />
            <button className="action" onClick={clear}>
              Limpar filtros
            </button>
          </p>
        )}
      </section>
      <OliveLook />
      <section
        className="bg-blue text-white text-center py-10 md:py-16 px-5"
        id="manifesto"
      >
        <Image
          src="/images/brand/ferg-beija-flor-oficial.png"
          width={65}
          height={65}
          alt=""
          className="brightness-0 invert mx-auto"
        />
        <h2 className="title">Seu movimento. Suas escolhas. Seu tempo.</h2>
        <Link className="action text-ink bg-mist px-5" href="/nossa-historia">
          Conheça a FERG <ArrowRight />
        </Link>
      </section>
    </main>
  );
}

function OliveLook() {
  const pieces = products.filter(
    (p) =>
      p.colors.includes("Verde oliva") &&
      ["short-saia", "top-alcas-finas"].includes(p.id),
  );
  return (
    <section className="look" aria-label="Look verde oliva">
      <div className="relative aspect-[2/3]">
        <Image
          src={products.find((p) => p.id === "short-saia")!.images[0]}
          alt="Top de alças e short saia em verde oliva"
          fill
          sizes="(max-width:767px) 100vw, 480px"
          className="object-contain"
        />
      </div>
      <div className="px-6 py-9 md:p-10">
        <p className="eyebrow">Em verde oliva</p>
        <h2 className="title">Complete seu look</h2>
        {pieces.map((p) => (
          <Link
            key={p.id}
            className="flex items-center justify-between gap-2 py-4 border-t border-black/20"
            href={"/produto/" + p.id + "?cor=Verde%20oliva"}
          >
            <span>
              {p.id === "short-saia" ? "Short saia" : "Top de alças finas"}
              <small className="block mt-1 text-sm">
                {p.price === null ? "Consultar valor" : brl(p.price)}
              </small>
            </span>
            <ArrowRight size={19} />
          </Link>
        ))}
        <p className="text-sm mt-4">Peças vendidas separadamente.</p>
      </div>
    </section>
  );
}
