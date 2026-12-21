"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Ruler, Truck, RefreshCcw } from "lucide-react";
import { categories, products } from "@/lib/products";
import { primary, description } from "@/lib/catalog";
import { Card } from "./card";
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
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
    return () => window.removeEventListener("popstate", read);
  }, []);
  const term = normalize(query);
  const shown = products.filter(
    (p) =>
      (filter === "Todos" || filter === p.category) &&
      normalize(
        [p.name, p.category, description(p), ...p.colors].join(" "),
      ).includes(term),
  );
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
      <section className="wrap section" id="selecao">
        <p className="eyebrow">Seleção FERG</p>
        <h2 className="title">Para o seu ritmo</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 lg:gap-6">
          {[
            "camiseta-recortes",
            "short-saia",
            "jaqueta-feminina",
            "bermuda-feminina",
          ].map((id) => (
            <Card featured key={id} p={products.find((p) => p.id === id)!} />
          ))}
        </div>
      </section>
      <section id="colecao" className="wrap section border-t border-black/10">
        <div className="flex flex-wrap justify-between items-center gap-5">
          <h2 className="title !mb-0">A coleção</h2>
          <label className="flex items-center gap-3 border-b border-black/40 w-full sm:w-72">
            <Search size={19} />
            <input
              id="busca"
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
              <button
                onClick={() => change("Todos", "")}
                className="underline min-h-11"
              >
                Limpar
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-10 mt-7">
          {shown.map((p) => (
            <Card
              key={p.id}
              p={p}
              color={
                (term && p.colors.find((c) => normalize(c).includes(term))) ||
                primary(p)
              }
            />
          ))}
        </div>
        {!shown.length && (
          <p className="py-10">
            Nenhuma peça encontrada. Tente outra cor ou limpe os filtros.
          </p>
        )}
      </section>
      <section className="look">
        <div className="relative aspect-[4/5]">
          <Image
            src={products.find((p) => p.id === "short-saia")!.images[0]}
            alt="Top e short saia verde oliva"
            fill
            sizes="(max-width:767px) 100vw, 40vw"
            className="object-contain"
          />
        </div>
        <div className="p-8 md:p-14">
          <p className="eyebrow">Complete seu look</p>
          <h2 className="title">Em verde oliva</h2>
          <Link className="action" href="/produto/top-alcas-finas">
            Top de alças finas <ArrowRight />
          </Link>
          <br />
          <Link className="action" href="/produto/short-saia">
            Short saia <ArrowRight />
          </Link>
          <p className="text-sm mt-6">Peças vendidas separadamente.</p>
        </div>
      </section>
      <section
        className="bg-blue text-white text-center py-20 px-5"
        id="manifesto"
      >
        <Image
          src="/images/brand/ferg-beija-flor-oficial.png"
          width={65}
          height={65}
          alt=""
          className="brightness-0 invert mx-auto"
        />
        <h2 className="title">Movimento com consciência.</h2>
        <Link className="action text-ink bg-mist px-5" href="/nossa-historia">
          Conheça a FERG <ArrowRight />
        </Link>
      </section>
    </main>
  );
}
