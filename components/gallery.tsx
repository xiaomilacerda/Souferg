"use client";
import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minus,
  X,
  ZoomIn,
} from "lucide-react";
import { type Product } from "@/lib/products";
import { Modal } from "./modal";
import { alt } from "@/lib/catalog";

export function ProductGallery({
  product,
  pictures,
  active,
  setActive,
  color,
}: {
  color: string;
  product: Product;
  pictures: string[];
  active: number;
  setActive: (i: number) => void;
}) {
  const [lightbox, setLightbox] = useState(false),
    [zoom, setZoom] = useState(1),
    [offset, setOffset] = useState({ x: 0, y: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  function constrain(x: number, y: number, z = zoom) {
    const box = stage.current,
      img = box?.querySelector("img");
    if (!box || !img?.naturalWidth) return { x: 0, y: 0 };
    const { clientWidth: w, clientHeight: h } = box;
    const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight) * z;
    const limit = (value: number, overflow: number) =>
      Math.sign(value) * Math.min(Math.abs(value), Math.max(0, overflow / 2));
    return {
      x: limit(x, img.naturalWidth * scale - w),
      y: limit(y, img.naturalHeight * scale - h),
    };
  }
  useEffect(() => {
    if (!lightbox) return;
    const resetPosition = () => setOffset({ x: 0, y: 0 });
    window.addEventListener("resize", resetPosition);
    return () => window.removeEventListener("resize", resetPosition);
  }, [lightbox]);
  useEffect(() => {
    setOffset((o) => constrain(o.x, o.y, zoom));
  }, [zoom]);
  const touch = useRef<{
    distance: number;
    x: number;
    y: number;
    startX: number;
    startY: number;
  } | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const swipe = useRef<[number, number] | null>(null);
  useEffect(() => {
    const list = strip.current,
      child = list?.children[active] as HTMLElement | undefined;
    if (list && child)
      list.scrollLeft =
        child.offsetLeft - (list.clientWidth - child.clientWidth) / 2;
  }, [active]);
  const reset = () => {
    setLightbox(false);
    setOffset({ x: 0, y: 0 });
    setZoom(1);
  };
  const select = (i: number) => {
    setActive((i + pictures.length) % pictures.length);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };
  useEffect(() => {
    if (!lightbox) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") select(active + 1);
      if (e.key === "ArrowLeft") select(active - 1);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
    };
  }, [lightbox, active]);
  const onStart = (e: React.TouchEvent) => {
    dragged.current = e.touches.length > 1;
    if (e.touches.length === 2) {
      const a = e.touches[0],
        b = e.touches[1];
      touch.current = {
        distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
        x: zoom,
        y: 0,
        startX: a.clientX,
        startY: a.clientY,
      };
    } else if (e.touches.length === 1) {
      touch.current = {
        distance: 0,
        x: offset.x,
        y: offset.y,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
      };
    }
  };
  const onMove = (e: React.TouchEvent) => {
    if (!touch.current) return;
    dragged.current = true;
    if (e.touches.length === 2 && touch.current.distance) {
      const a = e.touches[0],
        b = e.touches[1];
      setZoom(
        Math.max(
          1,
          Math.min(
            2.5,
            (touch.current.x *
              Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)) /
              touch.current.distance,
          ),
        ),
      );
    } else if (e.touches.length === 1 && zoom > 1) {
      setOffset(
        constrain(
          touch.current.x + e.touches[0].clientX - touch.current.startX,
          touch.current.y + e.touches[0].clientY - touch.current.startY,
        ),
      );
    }
  };
  const onEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    if (e.touches.length === 0) {
      if (zoom <= 1 && touch.current.distance === 0) {
        const dx = e.changedTouches[0]?.clientX - touch.current.startX;
        if (dx && Math.abs(dx) > 65 && pictures.length > 1)
          select(active + (dx < 0 ? 1 : -1));
      }
      touch.current = null;
      if (zoom <= 1) setOffset({ x: 0, y: 0 });
    }
  };
  if (!pictures.length)
    return (
      <div className="flex aspect-[4/5] items-center justify-center bg-mist text-sm text-ink/50">
        Fotografias em preparação
      </div>
    );
  return (
    <>
      <div className="relative w-full overflow-hidden bg-mist">
        <button
          className="group relative block aspect-[4/5] md:max-h-[72svh] w-full cursor-zoom-in"
          onTouchStart={(e) => {
            swipe.current = [e.touches[0].clientX, e.touches[0].clientY];
          }}
          onTouchEnd={(e) => {
            if (!swipe.current) return;
            const dx = e.changedTouches[0].clientX - swipe.current[0],
              dy = e.changedTouches[0].clientY - swipe.current[1];
            if (Math.abs(dx) > Math.max(52, Math.abs(dy)))
              select(active + (dx < 0 ? 1 : -1));
            swipe.current = null;
          }}
          onClick={() => setLightbox(true)}
          aria-label={`Ampliar foto ${active + 1} de ${pictures.length} de ${product.name}`}
        >
          <Image
            src={pictures[active]}
            alt={alt(product, color, pictures[active])}
            fill
            sizes="(max-width: 768px) 100vw, 56vw"
            priority
            className="object-contain"
          />
          <span className="absolute bottom-4 right-4 flex h-11 items-center gap-2 bg-white/95 px-4 text-xs shadow-sm">
            <Maximize2 size={15} /> Ampliar
          </span>
        </button>
        {pictures.length > 1 && (
          <>
            <button
              onClick={() => select(active - 1)}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 shadow-sm"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => select(active + 1)}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 shadow-sm"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
        <span
          aria-live="polite"
          className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-xs tabular-nums"
        >
          {active + 1} / {pictures.length}
        </span>
      </div>
      {pictures.length > 1 && (
        <div
          ref={strip}
          className="relative mt-3 flex gap-2 overflow-x-auto pb-2"
          aria-label="Fotografias disponíveis"
        >
          {pictures.map((src, i) => (
            <button
              key={src}
              aria-label={`Ver foto ${i + 1}`}
              aria-pressed={i === active}
              onClick={() => select(i)}
              className={`relative h-20 w-[64px] shrink-0 overflow-hidden border-2 bg-mist ${i === active ? "border-ink" : "border-transparent"}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="76px"
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}
      {lightbox && (
        <Modal
          full
          close={reset}
          label={`Ampliação das fotos de ${product.name}`}
        >
          <div className="flex min-h-[60px] items-center justify-between border-b border-ink/10 px-5">
            <span
              aria-live="polite"
              className="max-w-[65vw] truncate text-xs uppercase tracking-widest"
            >
              {color} · {product.name} · {active + 1}/{pictures.length}
            </span>
            <button
              aria-label="Fechar ampliação"
              onClick={() => reset()}
              className="flex h-11 w-11 items-center justify-center"
            >
              <X size={23} />
            </button>
          </div>
          <div
            ref={stage}
            className="relative min-h-0 flex-1 overflow-hidden"
            onTouchStart={onStart}
            onTouchMove={onMove}
            onPointerDown={(e) => {
              dragged.current = false;
              if (e.pointerType === "mouse" && zoom > 1)
                e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (
                e.pointerType !== "mouse" ||
                zoom <= 1 ||
                !e.currentTarget.hasPointerCapture(e.pointerId)
              )
                return;
              dragged.current = true;
              setOffset((o) => constrain(o.x + e.movementX, o.y + e.movementY));
            }}
            onTouchEnd={onEnd}
            style={{
              touchAction: "none",
              cursor: zoom > 1 ? "grab" : "zoom-in",
            }}
          >
            <div
              className="relative h-full w-full"
              style={{
                transform: `translate(${offset.x}px,${offset.y}px) scale(${zoom})`,
                transition:
                  touch.current || dragged.current
                    ? "none"
                    : "transform .2s ease",
              }}
              onClick={(e) => {
                if (dragged.current || e.detail > 1) return;
                const r = stage.current!.getBoundingClientRect();
                const z = zoom === 1 ? 2.5 : 1;
                setZoom(z);
                setOffset(
                  constrain(
                    (r.left + r.width / 2 - e.clientX) * (z - 1),
                    (r.top + r.height / 2 - e.clientY) * (z - 1),
                    z,
                  ),
                );
              }}
            >
              <Image
                src={pictures[active]}
                alt={alt(product, color, pictures[active])}
                fill
                sizes="100vw"
                unoptimized
                draggable={false}
                className="object-contain"
                priority
              />
            </div>
            {pictures.length > 1 && zoom === 1 && (
              <>
                <button
                  onClick={() => select(active - 1)}
                  className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/90"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft />
                </button>
                <button
                  onClick={() => select(active + 1)}
                  className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/90"
                  aria-label="Próxima foto"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
          <div className="flex min-h-16 items-center justify-center gap-5 border-t border-ink/10">
            <button
              onClick={() => {
                setOffset({ x: 0, y: 0 });
                setZoom(Math.max(1, zoom - 0.5));
                if (zoom <= 1.5) setOffset({ x: 0, y: 0 });
              }}
              aria-label="Reduzir zoom"
              className="flex h-11 w-11 items-center justify-center"
            >
              <Minus />
            </button>
            <span className="w-16 text-center text-sm tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(2.5, zoom + 0.5))}
              aria-label="Ampliar zoom"
              className="flex h-11 w-11 items-center justify-center"
            >
              <ZoomIn />
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
