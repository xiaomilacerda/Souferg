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
  swatch, selectedColor,
  related,
  findProduct,
} from "@/lib/catalog";
import { Quantity, useCart } from "./cart";
import { ProductGallery } from "./gallery";
import { Modal } from "./modal";
import { Measurements } from "./measurements";
import { Card } from "./card";
export default function ProductPage({
  product: p,
  initialColor,
}: {
  product: Product;
  initialColor: string;
}) {
  const [color, setColor] = useState(initialColor),
    [active, setActive] = useState(0),
    [size, setSize] = useState(""),
    [qty, quantity] = useState(1),
    [error, setError] = useState(false);
  const { add } = useCart();
  const [back, setBack] = useState("/#colecao");
  const photos = pictures(p, color);
  const [quick, showQuick] = useState(false);
  useEffect(() => {
    const options = document.getElementById("opcoes");
    if (!options) return;
    const viewport = window.visualViewport;
    const listener = () => {
      const available = viewport?.height ?? window.innerHeight;
      const start = options.getBoundingClientRect().top;
      // Em telas baixas o atalho ocupa sua própria linha acima da galeria.
      // Nos demais casos só flutua se houver espaço depois das miniaturas.
      showQuick(
        window.innerHeight <= 740 ||
          (start > available - 125 &&
            start <= available - 92 &&
            window.scrollY < 12),
      );
    };
    listener();
    window.addEventListener("scroll", listener, { passive: true });
    window.addEventListener("resize", listener);
    viewport?.addEventListener("resize", listener);
    return () => {
      window.removeEventListener("scroll", listener);
      window.removeEventListener("resize", listener);
      viewport?.removeEventListener("resize", listener);
    };
  }, [color]);
  const [guide, setGuide] = useState(false);
  useEffect(() => {
    try {
      const previous = sessionStorage.getItem("ferg-size-" + p.id);
      if (previous && p.sizes.includes(previous)) setSize(previous);
    } catch {}
    const sync = () => {
      const c = new URL(location.href).searchParams.get("cor");
      setColor(selectedColor(p, c));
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
          <p className="eyebrow">
            <Link className="hidden md:inline" href="/#colecao">
              Coleção /{" "}
            </Link>
            <Link
              href={
                "/?categoria=" + encodeURIComponent(p.category) + "#colecao"
              }
            >
              {p.category}
            </Link>
          </p>
          <h1 className="title !mb-3">{shortName(p)}</h1>
          <p className="text-lg mb-5">
            {p.price === null ? "Valor sob consulta" : brl(p.price)}
          </p>
        </div>
        {quick && (
          <div className="quick md:hidden">
            <button
              className="cta"
              onClick={() => {
                const first = document.querySelector<HTMLButtonElement>(
                  p.sizes.length && !size
                    ? "#tamanhos .choice"
                    : ".details .choice",
                );
                first?.focus({ preventScroll: true });
                document
                  .getElementById("opcoes")
                  ?.scrollIntoView({ block: "start" });
              }}
            >
              {p.sizes.length && !size ? "Escolher tamanho" : "Escolher opções"}
            </button>
          </div>
        )}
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
        <div className="details" id="opcoes">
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
                  <span className="dot" style={{ background: swatch(p, c) }} />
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
                      try {
                        sessionStorage.setItem("ferg-size-" + p.id, s);
                      } catch {}
                      setError(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
                <button
                  type="button"
                  className="text-sm underline ml-auto py-3"
                  onClick={() => setGuide(true)}
                >
                  Guia de medidas
                </button>
                {guide && (
                  <Modal label="Guia de medidas" close={() => setGuide(false)}>
                    <div className="flex justify-between items-center px-5 py-3 border-b">
                      <h2 className="editorial text-3xl">Guia de medidas</h2>
                      <button
                        className="min-h-11 underline"
                        onClick={() => setGuide(false)}
                      >
                        Fechar
                      </button>
                    </div>
                    <div className="overflow-y-auto p-5">
                      <p className="mb-4">
                        Use uma fita métrica paralela ao chão, sem apertar.
                      </p>
                      <Measurements />
                      <a
                        className="cta mt-5"
                        href={contact(
                          "Olá! Pode me orientar sobre o tamanho de " +
                            p.name +
                            " · " +
                            color +
                            "?",
                        )}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Consultar medidas da peça
                      </a>
                      <button
                        className="min-h-11 underline w-full mt-3"
                        onClick={() => setGuide(false)}
                      >
                        Voltar à peça
                      </button>
                    </div>
                  </Modal>
                )}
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
            {p.id === "camiseta-recortes" && size === "GG" && qty === 1
              ? "GG disponível."
              : !p.available && "Estoque a confirmar com a FERG."}
          </p>
          <button id="add" className="cta" onClick={submit}>
            {p.price === null ? "Adicionar à consulta" : "Adicionar à sacola"}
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
        <h2 className="title text-center">Combine com</h2>
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          {suggestion.map((id) => (
            <Card
              key={id}
              p={findProduct(id)!}
              color={
                findProduct(id)!.colors.includes(color) ? color : undefined
              }
            />
          ))}
        </div>
      </section>
    </main>
  );
}
