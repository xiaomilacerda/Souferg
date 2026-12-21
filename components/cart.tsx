"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ShoppingBag, Plus, Minus, Trash2, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  brl,
  contact,
  findProduct,
  shortName,
  pictures,
  alt,
} from "@/lib/catalog";
import { Modal } from "./modal";
type Line = { id: string; size: string; color: string; qty: number };
const key = (i: Line) => [i.id, i.color, i.size].join("|");
const storage = "ferg-cart-v2";
const limit = (v: number) => Math.max(1, Math.min(20, Math.floor(v) || 1));
function merge(items: Line[], item: Line) {
  const same = items.find((i) => key(i) === key(item));
  return same
    ? items.map((i) =>
        i === same ? { ...i, qty: limit(i.qty + item.qty) } : i,
      )
    : [...items, { ...item, qty: limit(item.qty) }];
}
const Context = createContext<{
  add: (line: Line) => void;
  open: () => void;
  count: number;
}>({ add: () => {}, open: () => {}, count: 0 });
export const useCart = () => useContext(Context);
export function BagButton() {
  const { open, count } = useCart();
  return (
    <button
      className="icon gap-1"
      aria-label={"Abrir sacola com " + count + " itens"}
      onClick={open}
    >
      <ShoppingBag size={21} />
      <span className="text-xs">{count}</span>
    </button>
  );
}
export function Quantity({
  value,
  set,
  name = "",
}: {
  value: number;
  set: (n: number) => void;
  name?: string;
}) {
  return (
    <div className="inline-flex border border-black/20 items-center text-sm">
      <button
        aria-label={"Diminuir quantidade " + name}
        disabled={value <= 1}
        className="icon"
        onClick={() => set(value - 1)}
      >
        <Minus size={15} />
      </button>
      <span className="min-w-6 text-center" aria-live="polite">
        {value}
      </span>
      <button
        aria-label={"Aumentar quantidade " + name}
        disabled={value >= 20}
        className="icon"
        onClick={() => set(value + 1)}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Line[]>([]),
    [ready, setReady] = useState(false),
    [visible, show] = useState(false),
    [undo, setUndo] = useState<Line>(),
    [warning, warn] = useState(""),
    [editing, edit] = useState<Line>();
  const [original, setOriginal] = useState("");
  useEffect(() => {
    try {
      const raw = JSON.parse(
        localStorage.getItem(storage) ??
          localStorage.getItem("ferg-cart") ??
          "[]",
      );
      let valid: Line[] = [];
      if (Array.isArray(raw))
        for (const i of raw) {
          const p = findProduct(i?.id);
          if (
            !p ||
            !p.colors.includes(i.color) ||
            (p.sizes.length && !p.sizes.includes(i.size))
          ) {
            warn("Algumas opções mudaram. Confira sua seleção.");
            continue;
          }
          valid = merge(valid, {
            id: p.id,
            color: i.color,
            size: p.sizes.length ? i.size : "",
            qty: limit(Number(i.qty)),
          });
        }
      setItems(valid);
    } catch {
      warn("Não foi possível recuperar a sacola anterior.");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(storage, JSON.stringify(items));
      } catch {
        warn("Esta sacola só ficará disponível enquanto você navega.");
      }
  }, [items, ready]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const lines = items.map((i) => ({ ...i, p: findProduct(i.id)! }));
  const pending = lines.filter((i) => i.p.price === null).length;
  const total = lines.reduce((sum, i) => sum + (i.p.price ?? 0) * i.qty, 0);
  const label =
    pending && pending < lines.length
      ? "Subtotal dos itens com preço confirmado"
      : "Subtotal";
  const amount = pending === lines.length ? "Valor a confirmar" : brl(total);
  const message = [
    "Olá! Vim pelo site FERG e gostaria de confirmar meu pedido.",
    ...lines.map((i) =>
      [
        i.p.name,
        i.color,
        i.size && "Tam. " + i.size,
        i.qty + " un.",
        i.p.price === null ? "Preço a confirmar" : brl(i.p.price * i.qty),
      ]
        .filter(Boolean)
        .join(" · "),
    ),
    label + " " + amount,
    "Podem confirmar disponibilidade, frete e valor final?",
  ].join("\n");
  function close() {
    show(false);
    edit(undefined);
    setUndo(undefined);
  }
  function add(i: Line) {
    setItems((prev) => merge(prev, i));
    setUndo(undefined);
    show(true);
  }
  return (
    <Context.Provider value={{ add, open: () => show(true), count }}>
      {children}
      {visible && (
        <Modal label="Sua sacola" close={close}>
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="editorial text-3xl">Sua sacola ({count})</h2>
            <button aria-label="Fechar sacola" onClick={close} className="icon">
              <X />
            </button>
          </div>
          <div className="flex-1 overflow-auto px-5 pb-5 min-h-0">
            {warning && <p role="status">{warning}</p>}
            {lines.map(({ p, ...line }) => {
              const active = editing && original === key(line),
                src = pictures(p, line.color)[0];
              return (
                <div key={key(line)} className="py-5 border-b">
                  <div className="flex gap-4">
                    <Link
                      href={
                        "/produto/" +
                        p.id +
                        "?cor=" +
                        encodeURIComponent(line.color)
                      }
                      onClick={close}
                      className="relative overflow-hidden shrink-0 w-[28%] max-w-[88px] h-[116px] bg-mist"
                    >
                      {src ? (
                        <Image
                          src={src}
                          alt={alt(p, line.color, src)}
                          fill
                          sizes="88px"
                          className={
                            p.id === "faixa-cabelo-ferg" &&
                            line.color === "Branco"
                              ? "object-contain band"
                              : "object-contain"
                          }
                        />
                      ) : (
                        "FERG"
                      )}
                    </Link>
                    <div className="min-w-0">
                      <h3 className="font-medium">{shortName(p)}</h3>
                      <p className="text-sm my-2">
                        {[line.color, line.size].filter(Boolean).join(" · ")}
                      </p>
                      <p>
                        {p.price === null
                          ? "Sob consulta"
                          : brl(p.price * line.qty)}
                      </p>
                      <button
                        className="underline text-sm min-h-11"
                        onClick={() => {
                          setOriginal(key(line));
                          edit(active ? undefined : line);
                        }}
                      >
                        {active ? "Cancelar" : "Editar opções"}
                      </button>
                    </div>
                  </div>
                  {active && editing && (
                    <div className="flex flex-wrap gap-2 py-3">
                      <select
                        aria-label="Cor"
                        className="p-2 bg-white border"
                        value={editing.color}
                        onChange={(e) =>
                          edit({ ...editing, color: e.target.value })
                        }
                      >
                        {p.colors.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      {!!p.sizes.length && (
                        <select
                          aria-label="Tamanho"
                          className="p-2 bg-white border"
                          value={editing.size}
                          onChange={(e) =>
                            edit({ ...editing, size: e.target.value })
                          }
                        >
                          {p.sizes.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      )}
                      <button
                        className="underline min-h-11"
                        onClick={() => {
                          setItems(
                            merge(
                              items.filter((x) => key(x) !== key(line)),
                              editing,
                            ),
                          );
                          edit(undefined);
                        }}
                      >
                        Salvar
                      </button>
                    </div>
                  )}
                  <div className="flex justify-between mt-2">
                    <Quantity
                      name={p.name}
                      value={line.qty}
                      set={(qty) => {
                        setItems(
                          items.map((x) =>
                            key(x) === key(line) ? { ...x, qty } : x,
                          ),
                        );
                        edit(undefined);
                      }}
                    />
                    <button
                      className="icon"
                      aria-label={"Remover " + p.name}
                      onClick={() => {
                        setUndo(line);
                        edit(undefined);
                        setItems(items.filter((x) => key(x) !== key(line)));
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  {line.qty === 20 && (
                    <small>Limite de 20 unidades por opção.</small>
                  )}
                </div>
              );
            })}
            {undo && (
              <button className="underline py-3" onClick={() => add(undo)}>
                Desfazer remoção
              </button>
            )}
            {!count && (
              <p className="editorial text-3xl my-10">
                Sua seleção começa aqui.
              </p>
            )}
            <Link
              href="/#colecao"
              onClick={close}
              className="block underline py-4"
            >
              {count ? "Continuar comprando" : "Explorar coleção"}
            </Link>
          </div>
          {!!count && (
            <div className="checkout">
              <div
                aria-live="polite"
                className="flex justify-between gap-2 text-sm"
              >
                <span>{label}</span>
                <b className="shrink-0">{amount}</b>
              </div>
              <p className="text-sm my-3">
                {pending > 0 && pending + " com preço a confirmar. "}Confirmamos{" "}
                <Link href="/entregas" onClick={close} className="underline">
                  frete
                </Link>
                , disponibilidade e valor final pelo WhatsApp.{" "}
                <Link href="/trocas" onClick={close} className="underline">
                  Trocas
                </Link>
              </p>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={contact(message)}
                className="cta"
              >
                Enviar pedido pelo WhatsApp
              </a>
            </div>
          )}
        </Modal>
      )}
    </Context.Provider>
  );
}
