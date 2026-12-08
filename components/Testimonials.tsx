"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import type { Blessing } from "@/lib/rsvp-schema";
import { Mask } from "./Mask";
import { BLESSINGS_UPDATED } from "./RsvpForm";

type Quote = { text: string; name: string; role: string };

/** "ONELLY BARROSO" or "onelly barroso" → "Onelly Barroso". Joining words stay small: "María de los Ángeles". */
const SMALL_WORDS = new Set(["de", "del", "la", "las", "los", "y", "e"]);

const properName = (name: string) =>
  name
    .trim()
    .toLocaleLowerCase("es")
    .replace(/\p{L}[\p{L}\p{M}]*/gu, (word, at: number) =>
      at > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toLocaleUpperCase("es") + word.slice(1),
    );

/** Shown until the first guest leaves a blessing. */
const EMPTY_QUOTE: Quote = {
  text: "Aquí estarán todas sus palabras de bendición para nosotros. Cada mensaje, cada oración y cada buen deseo formará parte de la historia que comenzamos a escribir juntos. ¡Queremos leerte y guardar tus palabras en nuestro corazón!",
  name: "Marguin & María",
  role: "Sé el primero en dejarnos tu bendición",
};

const leaf = "pointer-events-none absolute hidden w-[22rem] max-w-none select-none opacity-25 text-on-band md:block";

/** Long messages are cut to a few lines with "Leer más", so slides keep a similar height. */
function Message({ text, open, onToggle }: { text: string; open: boolean; onToggle: () => void }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [cut, setCut] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    // Fires on first layout and again if the screen is rotated or resized
    const observer = new ResizeObserver(() => setCut(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [open, text]);

  return (
    <>
      <p ref={ref} className={`mx-auto max-w-3xl break-words pt-3 text-[15px] leading-relaxed md:text-base ${open ? "" : "line-clamp-6"}`}>
        {text}
      </p>
      {(cut || open) && (
        <button type="button" onClick={onToggle} aria-expanded={open} className="mt-1 cursor-pointer py-1 text-sm font-semibold underline underline-offset-4">
          {open ? "Leer menos" : "Leer más"}
        </button>
      )}
    </>
  );
}

function Arrow({ label, flip, onClick }: { label: string; flip?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-on-band/40 transition-[background-color,border-color,transform] duration-200 hover:border-on-band hover:bg-on-band/10 active:scale-95"
    >
      <svg viewBox="0 0 24 24" className={`size-5 ${flip ? "-scale-x-100" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M14.5 6l-6 6 6 6" />
      </svg>
    </button>
  );
}

/** Takes the height of what is inside, easing between a short message and a long one. */
function FitHeight({ children, instant }: { children: ReactNode; instant: boolean | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div className="overflow-hidden" initial={false} animate={{ height }} transition={{ duration: instant ? 0 : 0.35, ease: [0.25, 1, 0.5, 1] }}>
      <div ref={ref}>{children}</div>
    </motion.div>
  );
}

/** Quote slider on a warm sand band, shown between the bridesmaids and groomsmen. */
export function Testimonials() {
  const reduce = useReducedMotion();
  // dir: which way the new message slides in
  const [{ i, dir }, setSlide] = useState({ i: 0, dir: 1 });
  const [paused, setPaused] = useState(false);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const [live, setLive] = useState<Quote[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // The words of blessing guests left in the RSVP form, newest first
  const load = useCallback(() => {
    fetch("/api/blessings", { cache: "no-store" })
      .then((r) => r.json() as Promise<{ blessings?: Blessing[] }>)
      .then(({ blessings = [] }) => {
        setLive(
          blessings.map((b) => ({
            text: b.blessing,
            name: properName(b.name),
            role: b.attend === "yes" ? "Nos acompañará en la boda" : "Nos acompaña a la distancia",
          })),
        );
        setSlide({ i: 0, dir: 1 });
        setOpenAt(null);
      })
      .catch(() => {
        /* keep whatever is showing */
      });
  }, []);

  useEffect(() => {
    load();
    window.addEventListener(BLESSINGS_UPDATED, load);
    return () => window.removeEventListener(BLESSINGS_UPDATED, load);
  }, [load]);

  const quotes = live.length ? live : [EMPTY_QUOTE];

  const total = quotes.length;
  const at = i % total;
  const q = quotes[at];
  const open = openAt === at;

  const go = useCallback(
    (step: 1 | -1) => {
      setOpenAt(null);
      setSlide((v) => ({ i: (v.i + step + total) % total, dir: step }));
    },
    [total],
  );

  // Moves on by itself, giving longer messages more reading time. Waits while hovered or expanded.
  useEffect(() => {
    if (reduce || paused || open || total < 2) return;
    const id = setTimeout(() => go(1), Math.max(7000, q.text.length * 55));
    return () => clearTimeout(id);
  }, [reduce, paused, open, total, go, q, at]);

  const onTouchStart = (e: TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    setPaused(true);
  };
  const onTouchEnd = (e: TouchEvent) => {
    setPaused(false);
    const from = touch.current;
    touch.current = null;
    if (!from || total < 2) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    // A mostly sideways swipe; up/down is the page scrolling
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Palabras del cortejo nupcial"
      className="relative overflow-hidden bg-band px-5 py-14 text-center text-on-band md:py-20"
      // Mouse only: on phones a tap would otherwise leave the slider paused for good
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => setPaused(false)}
    >
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className={`${leaf} -left-24 top-0`} />
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className={`${leaf} -right-24 top-0 -scale-x-100`} />

      <div className="relative mx-auto grid max-w-5xl grid-cols-[auto_1fr_auto] items-start gap-2 md:gap-8">
        <span aria-hidden className="font-serif text-6xl font-black leading-[0.8] text-on-band/35 md:text-[9rem]">“</span>

        <div className="min-w-0" aria-live={paused ? "polite" : "off"}>
          <FitHeight instant={reduce}>
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={at}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: 28 * d }),
                  show: { opacity: 1, x: 0 },
                  leave: (d: number) => ({ opacity: 0, x: -28 * d }),
                }}
                initial={reduce ? false : "enter"}
                animate="show"
                exit={reduce ? undefined : "leave"}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                <Message text={q.text} open={open} onToggle={() => setOpenAt(open ? null : at)} />
                <h3 className="mt-8 break-words text-3xl md:mt-12 md:text-4xl">{q.name}</h3>
                <div aria-hidden className="mx-auto my-3 h-px w-16 bg-on-band/40" />
                <p className="text-sm italic text-on-band/90">{q.role}</p>
                {!live.length && (
                  <a href="#rsvp" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">
                    Dejar mi bendición
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </FitHeight>
        </div>

        <span aria-hidden className="font-serif text-6xl font-black leading-[0.8] text-on-band/35 md:text-[9rem]">”</span>
      </div>

      {total > 1 && (
        <div className="relative mt-8 flex justify-center gap-8">
          <Arrow label="Bendición anterior" onClick={() => go(-1)} />
          <Arrow label="Bendición siguiente" flip onClick={() => go(1)} />
        </div>
      )}
    </section>
  );
}
