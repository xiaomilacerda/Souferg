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
  catalogColor,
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
            !p.colors.includes(catalogColor(i.color)) ||
            (p.sizes.length && !p.sizes.includes(i.size))
          ) {
            warn("Algumas opções mudaram. Confira sua seleção.");
            continue;
          }
          valid = merge(valid, {
            id: p.id,
            color: catalogColor(i.color),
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
  const duplicate =
    editing &&
    items.find((x) => key(x) !== original && key(x) === key(editing));
  const exceeds = !!(editing && duplicate && duplicate.qty + editing.qty > 20);
  const [notice, notify] = useState("");
  function saveOptions() {
    if (!editing || exceeds) return;
    setItems(
      merge(
        items.filter((x) => key(x) !== original),
        editing,
      ),
    );
    notify(
      "Opções salvas: " +
        [editing.color, editing.size].filter(Boolean).join(" · "),
    );
    edit(undefined);
  }
  function close() {
    notify("");
    show(false);
    edit(undefined);
    setUndo(undefined);
  }
  function add(i: Line) {
    const previous = items.find((x) => key(x) === key(i));
    if (previous && previous.qty + i.qty > 20) {
      notify(
        "Não foi possível adicionar. Você já tem " +
          previous.qty +
          " desta opção. O limite é de 20 unidades.",
      );
      show(true);
      return;
    }
    notify("");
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
              const active = !!editing && original === key(line),
                shown = active && editing ? editing : line,
                src = pictures(p, shown.color)[0];
              return (
                <div
                  key={key(line)}
                  className={
                    active ? "py-4 px-2 bg-mist border-b" : "py-4 border-b"
                  }
                >
                  <div className="flex gap-4">
                    <Link
                      href={
                        "/produto/" +
                        p.id +
                        "?cor=" +
                        encodeURIComponent(shown.color)
                      }
                      onClick={close}
                      className="relative overflow-hidden shrink-0 w-[28%] max-w-[88px] aspect-[3/4] self-start bg-mist"
                    >
                      {src ? (
                        <Image
                          src={src}
                          alt={alt(p, shown.color, src)}
                          fill
                          sizes="88px"
                          className={
                            p.id === "faixa-cabelo-ferg" &&
                            shown.color === "Branco"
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
                        {[shown.color, shown.size].filter(Boolean).join(" · ")}
                      </p>
                      <p>
                        {p.price === null
                          ? "Sob consulta"
                          : brl(p.price * line.qty)}
                        {p.price !== null && line.qty > 1 && (
                          <small className="block">
                            {brl(p.price)} por unidade
                          </small>
                        )}
                      </p>
                      <button
                        disabled={!!editing && !active}
                        className="underline text-sm min-h-11"
                        onClick={() => {
                          notify("");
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
                        className="p-2 bg-white border min-h-11"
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
                          className="p-2 bg-white border min-h-11"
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
                      {duplicate && (
                        <p role="status" className="text-sm">
                          {exceeds
                            ? "Essa combinação ultrapassa 20 unidades. Escolha outra opção ou cancele para ajustar a quantidade."
                            : "Ao salvar, as duas linhas serão reunidas em " +
                              (editing.qty + duplicate.qty) +
                              " unidades."}
                        </p>
                      )}
                    </div>
                  )}
                  <fieldset
                    disabled={!!editing}
                    className="flex justify-between mt-2 disabled:opacity-50"
                  >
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
                        notify("");
                        setUndo(line);
                        edit(undefined);
                        setItems(items.filter((x) => key(x) !== key(line)));
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </fieldset>
                  {line.qty === 20 && (
                    <small>Limite de 20 unidades por opção.</small>
                  )}
                </div>
              );
            })}
            {undo && !editing && (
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
              <p role="status" className="text-sm mb-1">
                {notice}
              </p>
              {editing ? (
                <>
                  <p className="text-sm mb-2">
                    Editando {shortName(findProduct(editing.id)!)} ·{" "}
                    {[editing.color, editing.size].filter(Boolean).join(" · ")}
                  </p>
                  <button
                    className="cta"
                    disabled={exceeds}
                    onClick={saveOptions}
                  >
                    {duplicate && !exceeds
                      ? "Salvar e reunir itens"
                      : "Salvar alterações"}
                  </button>
                  <button
                    className="w-full underline text-sm min-h-11"
                    onClick={() => edit(undefined)}
                  >
                    Cancelar edição
                  </button>
                </>
              ) : (
                <>
                  <div
                    aria-live="polite"
                    className="flex justify-between gap-2 text-sm"
                  >
                    <span>{label}</span>
                    <b className="shrink-0">{amount}</b>
                  </div>
                  <p className="text-sm my-2">
                    {pending > 0 &&
                      pending +
                        (pending === 1
                          ? " opção com preço a confirmar. "
                          : " opções com preço a confirmar. ")}
                    Confirmamos{" "}
                    <Link
                      href="/entregas"
                      onClick={close}
                      className="underline"
                    >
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
                    Revisar no WhatsApp
                  </a>
                </>
              )}
            </div>
          )}
        </Modal>
      )}
    </Context.Provider>
  );
}
