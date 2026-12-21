"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import type { Product } from "@/lib/products";
import {
  pictures,
  primary,
  contact,
  brl,
  description,
  shortName,
  swatches,
  related,
  findProduct,
} from "@/lib/catalog";
import { Quantity, useCart } from "./cart";
import { ProductGallery } from "./gallery";
import { Card } from "./card";
export default function ProductPage({ product: p }: { product: Product }) {
  const [color, setColor] = useState(primary(p)),
    [active, setActive] = useState(0),
    [size, setSize] = useState(""),
    [qty, quantity] = useState(1),
    [error, setError] = useState(false);
  const { add } = useCart();
  const [back, setBack] = useState("/#colecao");
  const photos = pictures(p, color);
  const [quick, showQuick] = useState(false);
  useEffect(() => {
    const button = document.getElementById("add");
    if (!button) return;
    const listener = () =>
      showQuick(button.getBoundingClientRect().top > window.innerHeight);
    listener();
    window.addEventListener("scroll", listener, { passive: true });
    window.addEventListener("resize", listener);
    return () => {
      window.removeEventListener("scroll", listener);
      window.removeEventListener("resize", listener);
    };
  }, [color]);
  useEffect(() => {
    const sync = () => {
      const c = new URL(location.href).searchParams.get("cor");
      setColor(c && p.colors.includes(c) ? c : primary(p));
      setActive(0);
    };
    try {
      const saved = sessionStorage.getItem("ferg-return");
      if (saved?.startsWith("?")) setBack("/" + saved + "#colecao");
    } catch {}
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [p]);
  function choose(c: string) {
    setActive(0);
    setColor(c);
    const u = new URL(location.href);
    u.searchParams.set("cor", c);
    history.replaceState(null, "", u);
  }
  function submit() {
    if (p.sizes.length && !size) {
      setError(true);
      document.querySelector<HTMLButtonElement>("#tamanhos button")?.focus();
      return;
    }
    add({ id: p.id, size, color, qty });
  }
  const suggestion =
    related[p.id] ||
    ["camiseta-recortes", "short-breeze"].filter((id) => id !== p.id);
  return (
    <main className="wrap pb-16">
      <Link className="inline-flex items-center gap-2 text-sm py-5" href={back}>
        <ArrowLeft size={16} />
        Voltar à coleção
      </Link>
      <div className="product">
        <div className="intro">
          <p className="eyebrow">{p.category}</p>
          <h1 className="title !mb-3">{shortName(p)}</h1>
          <p className="text-lg mb-5">
            {p.price === null ? "Valor sob consulta" : brl(p.price)}
          </p>
        </div>
        <div className="photos min-w-0">
          <ProductGallery
            key={p.id + color}
            product={p}
            color={color}
            pictures={photos}
            active={active}
            setActive={setActive}
          />
        </div>
        <div className="details">
          <fieldset>
            <legend className="text-sm">
              Cor · <b>{color}</b>
            </legend>
            <div className="flex flex-wrap gap-2 mt-3">
              {p.colors.map((c) => (
                <button
                  className="choice"
                  key={c}
                  aria-pressed={color === c}
                  onClick={() => choose(c)}
                >
                  <span className="dot" style={{ background: swatches[c] }} />
                  {c}
                  {c === color && <Check size={14} />}
                </button>
              ))}
            </div>
          </fieldset>
          {!!p.sizes.length && (
            <fieldset id="tamanhos" className="mt-6">
              <legend className="text-sm">Tamanho</legend>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {p.sizes.map((s) => (
                  <button
                    className="choice"
                    aria-pressed={s === size}
                    key={s}
                    onClick={() => {
                      setSize(s);
                      setError(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
                <Link
                  className="text-sm underline ml-auto py-3"
                  href="/guia-de-medidas"
                >
                  Guia de medidas
                </Link>
              </div>
              {error && (
                <p role="alert" className="mt-2 text-red-800">
                  Selecione um tamanho para continuar.
                </p>
              )}
            </fieldset>
          )}
          <div className="flex justify-between items-center border-t mt-6 pt-5 text-sm">
            Quantidade
            <Quantity set={quantity} value={qty} />
          </div>
          <p className="text-sm my-4">
            {qty === 20 && "Limite de 20 unidades por opção. "}
            {!p.available && "Disponibilidade a confirmar com a equipe FERG."}
          </p>
          {quick && (
            <div className="md:hidden fixed bottom-0 inset-x-0 bg-[#fcfbf8] border-t z-20 px-4 pt-2 pb-[max(8px,env(safe-area-inset-bottom))]">
              <button
                className="cta"
                onClick={() => {
                  const first =
                    document.querySelector<HTMLButtonElement>(
                      ".details .choice",
                    );
                  first?.focus({ preventScroll: true });
                  first?.scrollIntoView({ block: "center" });
                }}
              >
                Escolher opções
              </button>
            </div>
          )}
          <button id="add" className="cta" onClick={submit}>
            Adicionar à sacola
          </button>
          <a
            className="cta secondary mt-3"
            target="_blank"
            rel="noreferrer"
            href={contact(
              [
                "Olá! Gostaria de consultar",
                p.name,
                color,
                size && "tamanho " + size,
                qty + " un.",
                !photos.length && "Podem enviar fotos?",
                p.price === null && "Qual o valor?",
              ]
                .filter(Boolean)
                .join(" · "),
            )}
          >
            Consultar pelo WhatsApp
          </a>
          <div className="mt-7 text-[15px] leading-7">
            <details open>
              <summary>Sobre a peça</summary>
              <p>{description(p)}</p>
              <p className="text-sm mt-3">
                As demais peças das fotos são vendidas separadamente.
              </p>
            </details>
            <details>
              <summary>Cuidados</summary>Consulte a etiqueta da peça antes de
              lavar.{" "}
              <Link href="/cuidados" className="underline">
                Como cuidar
              </Link>
            </details>
            <details>
              <summary>Entregas e trocas</summary>Informe seu CEP no atendimento
              para conferir prazo e custo.{" "}
              <Link href="/entregas" className="underline">
                Entregas
              </Link>{" "}
              ·{" "}
              <Link href="/trocas" className="underline">
                Trocas e devoluções
              </Link>
            </details>
          </div>
        </div>
      </div>
      <section className="mt-16 border-t pt-8">
        <h2 className="title">Combine com</h2>
        <div className="grid grid-cols-2 gap-4 max-w-2xl">
          {suggestion.map((id) => (
            <Card key={id} p={findProduct(id)!} />
          ))}
        </div>
      </section>
    </main>
  );
}
