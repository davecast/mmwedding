"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Photo } from "@/lib/cloudinary";
import { photoDownloadUrl, photoUrl } from "@/lib/photo-url";
import { type GalleryItem, Lightbox } from "./Lightbox";

const AUTO_MS = 4000; // the slider advances one column this often
const MIN_SET = 12; // a loop needs at least this many tiles to be wider than the screen
const samples: GalleryItem[] = Array.from({ length: 10 }, (_, i) => i + 1).map((n) => ({
  id: `sample-${n}`,
  alt: `Foto de la boda ${n}`,
  width: 635,
  height: 635,
  src: (w) => (w > 700 ? `/images/gallery-img${n}.jpg` : `/images/gallery-thumb${n}.jpg`),
  download: `/images/gallery-img${n}.jpg`,
}));

/** Guest photos from Cloudinary in a two-row, endlessly looping slider; tap one to open the viewer. Samples show until the first real photo exists. */
export function GalleryGrid() {
  const [data, setData] = useState<{ cloudName: string; photos: Photo[] } | "loading" | "empty">("loading");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/photos", { cache: "no-store" })
      .then((r) => r.json() as Promise<{ cloudName: string | null; photos: Photo[] }>)
      .then((d) => alive && setData(d.cloudName && d.photos.length ? { cloudName: d.cloudName, photos: d.photos } : "empty"))
      .catch(() => alive && setData("empty"));
    return () => {
      alive = false;
    };
  }, []);

  const items = useMemo<GalleryItem[]>(() => {
    if (data === "loading") return [];
    if (data === "empty") return samples;
    return data.photos.map((p, n) => ({
      id: p.id,
      alt: `Foto de la boda ${n + 1}`,
      width: p.width,
      height: p.height,
      src: (w: number) => photoUrl(data.cloudName, p.id, w),
      download: photoDownloadUrl(data.cloudName, p.id),
    }));
  }, [data]);

  // One loop "set": every photo, repeated until it is long enough and even (two rows fill whole columns)
  const set = useMemo(() => {
    const out = items.map((_, n) => n);
    while (items.length && (out.length < MIN_SET || out.length % 2)) out.push(...items.map((_, n) => n));
    return out;
  }, [items]);
  // Three copies: the visitor stays in the middle one and is moved back there unnoticed
  const loop = useMemo(() => [...set, ...set, ...set], [set]);

  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const [hold, setHold] = useState(false); // pointer or keyboard is on the slider
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  /** Width of one set in pixels. */
  const setWidth = useCallback(() => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const next = el?.children[set.length] as HTMLElement | undefined;
    return first && next ? next.offsetLeft - first.offsetLeft : 0;
  }, [set.length]);

  /** Jump by whole sets back into the middle copy; the picture on screen is identical. */
  const recentre = useCallback(() => {
    const el = track.current;
    const w = setWidth();
    if (!el || !w) return;
    if (el.scrollLeft < w * 0.5) el.scrollLeft += w;
    else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w;
  }, [setWidth]);

  useLayoutEffect(() => {
    if (track.current) track.current.scrollLeft = setWidth();
  }, [loop, setWidth]);

  // Recentre once scrolling settles, so a swipe's momentum is never cut off
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => !drag.current && recentre(), 140);
  };
  useEffect(() => () => clearTimeout(settle.current), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      const a = el?.children[0] as HTMLElement | undefined;
      const b = el?.children[2] as HTMLElement | undefined; // two rows: index 2 starts the next column
      if (el && a && b) el.scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft), behavior: reduce ? "auto" : "smooth" });
    },
    [reduce],
  );

  useEffect(() => {
    if (reduce || hold || open !== null || !set.length) return;
    const id = setInterval(() => step(1), AUTO_MS);
    return () => clearInterval(id);
  }, [reduce, hold, open, set.length, step]);

  const endDrag = () => {
    const el = track.current;
    if (!drag.current || !el) return;
    const { moved } = drag.current;
    el.style.scrollSnapType = "";
    // keep `moved` until after the click event, so a drag never opens a photo
    setTimeout(() => (drag.current = null), 0);
    if (moved) recentre();
  };

  const arrow =
    "absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-deep/80 text-2xl leading-none text-on-deep shadow-lg transition-colors hover:bg-deep focus-visible:outline-2 focus-visible:outline-heading sm:grid";

  return (
    <div
      className="relative mt-12"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onTouchStart={() => setHold(true)}
      onTouchEnd={() => setHold(false)}
      onTouchCancel={() => setHold(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={() => setHold(false)}
    >
      {data === "loading" ? (
        <div aria-hidden className="grid grid-flow-col grid-rows-2 gap-2 overflow-hidden [grid-auto-columns:10rem] sm:[grid-auto-columns:14rem] lg:[grid-auto-columns:17rem]">
          {Array.from({ length: 12 }, (_, i) => <div key={i} className="aspect-square animate-pulse bg-card" />)}
        </div>
      ) : (
        <ul
          ref={track}
          aria-label="Fotos de la boda"
          onScroll={onScroll}
          onPointerDown={(e) => {
            // Mouse drag; touch screens already swipe natively
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            recentre();
            drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d || !(e.buttons & 1)) return;
            const dx = e.clientX - d.x;
            if (!d.moved && Math.abs(dx) < 6) return;
            d.moved = true;
            e.currentTarget.style.scrollSnapType = "none";
            e.currentTarget.scrollLeft = d.left - dx;
          }}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="relative grid cursor-grab snap-x snap-mandatory grid-flow-col grid-rows-2 gap-2 overflow-x-auto overscroll-x-contain [grid-auto-columns:10rem] [scrollbar-width:none] active:cursor-grabbing sm:[grid-auto-columns:14rem] lg:[grid-auto-columns:17rem] [&::-webkit-scrollbar]:hidden"
        >
          {loop.map((n, pos) => {
            const it = items[n];
            const main = pos >= set.length && pos < set.length + items.length; // the one copy read by assistive tech
            return (
              <li key={pos} className="snap-start" aria-hidden={!main}>
                <button
                  onClick={() => !drag.current?.moved && setOpen(n)}
                  tabIndex={main ? 0 : -1}
                  aria-label={`Abrir ${it.alt.toLowerCase()}`}
                  className="group relative block aspect-square w-full cursor-[inherit] overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  <Image
                    loader={({ width }) => it.src(width)}
                    src={it.id}
                    alt={it.alt}
                    width={600}
                    height={600}
                    sizes="(min-width: 1024px) 272px, (min-width: 640px) 224px, 160px"
                    draggable={false}
                    className="size-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-deep/0 transition-colors duration-300 group-hover:bg-deep/15" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {data !== "loading" && (
        <>
          <button onClick={() => step(-1)} aria-label="Fotos anteriores" className={`${arrow} left-3`}>‹</button>
          <button onClick={() => step(1)} aria-label="Fotos siguientes" className={`${arrow} right-3`}>›</button>
        </>
      )}

      <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </div>
  );
}
