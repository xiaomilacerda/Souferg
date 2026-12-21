"use client";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import {
  shortName,
  alt,
  pictures,
  primary,
  swatches,
  brl,
} from "@/lib/catalog";
export function Card({
  p,
  color = primary(p),
  featured = false,
}: {
  p: Product;
  color?: string;
  featured?: boolean;
}) {
  const [cover, next] = pictures(p, color);
  return (
    <article className="min-w-0" id={featured ? undefined : "card-" + p.id}>
      <Link
        href={"/produto/" + p.id + "?cor=" + encodeURIComponent(color)}
        className="group block"
        onClick={() => {
          try {
            if (location.pathname === "/") {
              sessionStorage.setItem("ferg-last", featured ? "" : p.id);
              sessionStorage.setItem("ferg-return", location.search);
            }
          } catch {}
        }}
      >
        <div className={"tile " + p.id}>
          {cover ? (
            <>
              <Image
                fill
                src={cover}
                sizes="(max-width:767px) 46vw,(max-width:1023px) 31vw, (max-width:1440px) 23vw,318px"
                alt={alt(p, color, cover)}
                className={
                  color === "Branco" && p.id === "faixa-cabelo-ferg"
                    ? "cover band object-contain"
                    : "cover object-contain"
                }
              />
              {next && (
                <Image
                  src={next}
                  alt=""
                  fill
                  sizes="(max-width:767px) 1px, 32vw"
                  className="alternate object-contain"
                />
              )}
            </>
          ) : (
            <div className="text-center text-sm px-2">
              <Image
                className="mx-auto mb-3 opacity-60"
                src="/images/brand/ferg-beija-flor-oficial.png"
                width={54}
                height={54}
                alt=""
              />
              Fotos em preparação
            </div>
          )}
        </div>
        <h3 className="mt-4 min-h-[2.7em] leading-[1.35] text-[15px] font-medium md:text-base">
          {shortName(p)}
        </h3>
        <p className="mt-1 text-[15px]">
          {p.price === null ? "Sob consulta" : brl(p.price)}
        </p>
        <div className="flex gap-2 items-center mt-3">
          {[color, ...p.colors.filter((c) => c !== color)].map((c) => (
            <span
              key={c}
              title={c}
              role="img"
              aria-label={c}
              className="dot"
              style={{ background: swatches[c] }}
            />
          ))}
          <small className="text-xs">
            {p.colors.length > 1 ? p.colors.length + " cores" : color}
          </small>
        </div>
      </Link>
    </article>
  );
}
