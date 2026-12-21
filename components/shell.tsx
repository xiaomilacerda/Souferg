"use client";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { contact, social } from "@/lib/catalog";
import { BagButton } from "./cart";
import { Modal } from "./modal";
const links = [
  [
    ["Coleção", "/#colecao"],
    ["Buscar peça", "/#busca"],
    ["Guia de medidas", "/guia-de-medidas"],
    ["Cuidados", "/cuidados"],
  ],
  [
    ["Atendimento", "/atendimento"],
    ["Entregas e frete", "/entregas"],
    ["Trocas e devoluções", "/trocas"],
    ["Perguntas frequentes", "/perguntas-frequentes"],
  ],
  [
    ["A marca", "/nossa-historia"],
    ["Manifesto", "/nossa-historia#manifesto"],
    ["Privacidade", "/privacidade"],
    ["Termos de uso", "/termos"],
  ],
];
function focusSearch() {
  if (location.pathname === "/")
    requestAnimationFrame(() => {
      const field = document.getElementById("busca");
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: "center" });
    });
}
function Groups({ close }: { close?: () => void }) {
  return (
    <>
      {links.map((group, i) => {
        const title = ["Comprar", "Ajuda", "FERG"][i];
        const entries = group.map(([name, url]) => (
          <Link
            className="block py-2 text-sm hover:underline"
            key={name}
            href={url}
            onClick={() => {
              close?.();
              if (url === "/#busca") focusSearch();
            }}
          >
            {name}
          </Link>
        ));
        return (
          <div key={title}>
            <div className={close && i === 0 ? "" : "hidden md:block"}>
              <h3 className="eyebrow mb-3">{title}</h3>
              {entries}
            </div>
            {(!close || i !== 0) && (
              <details className="md:hidden">
                <summary className="eyebrow">{title}</summary>
                {entries}
              </details>
            )}
          </div>
        );
      })}
    </>
  );
}
export function SiteHeader() {
  const [menu, set] = useState(false);
  return (
    <header className="sticky z-30 top-0 bg-[#fcfbf8]/95 backdrop-blur border-b border-black/10">
      <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center h-16 lg:h-20">
        <button
          className="inline-flex items-center justify-center min-h-11 min-w-11 lg:hidden justify-self-start"
          aria-label="Abrir menu"
          aria-expanded={menu}
          onClick={() => set(true)}
        >
          <Menu size={22} />
        </button>
        <nav className="hidden lg:flex gap-8 text-sm">
          <Link href="/#colecao">Coleção</Link>
          <Link href="/nossa-historia">A marca</Link>
          <Link href="/atendimento">Atendimento</Link>
        </nav>
        <Link href="/" className="signature flex gap-1 items-center">
          <Image
            src="/images/brand/ferg-beija-flor-oficial.png"
            width={32}
            height={32}
            alt=""
          />
          <Image src="/ferg-logo.svg" width={104} height={31} alt="FERG" />
        </Link>
        <div className="justify-self-end flex items-center gap-3">
          <Link
            href="/#busca"
            onClick={focusSearch}
            className="hidden sm:flex min-h-11 min-w-11 justify-center items-center"
            aria-label="Pesquisar"
          >
            <Search size={19} />
          </Link>
          <BagButton />
        </div>
        {menu && (
          <Modal label="Menu" close={() => set(false)}>
            <div className="p-6 overflow-auto grid gap-5">
              <button
                aria-label="Fechar menu"
                className="icon justify-self-end"
                onClick={() => set(false)}
              >
                <X />
              </button>
              <Groups close={() => set(false)} />
            </div>
          </Modal>
        )}
      </div>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="bg-mist">
      <div className="wrap grid md:grid-cols-4 md:gap-8 py-10 md:py-12">
        <div>
          <Link href="/" className="inline-flex items-center gap-1">
            <Image
              src="/images/brand/ferg-beija-flor-oficial.png"
              alt=""
              width={28}
              height={28}
            />
            <Image src="/ferg-logo.svg" width={112} height={34} alt="FERG" />
          </Link>
          <a
            href={contact("Olá! Preciso de ajuda com a loja FERG.")}
            target="_blank"
            rel="noreferrer"
            className="block underline mt-4 py-2 text-sm"
          >
            Falar pelo WhatsApp
          </a>
          <a
            className="block text-sm py-2 underline"
            href={social}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <small className="block my-4">
            © {new Date().getFullYear()} FERG
          </small>
        </div>
        <Groups />
      </div>
    </footer>
  );
}
