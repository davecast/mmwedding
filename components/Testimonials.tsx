"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { Blessing } from "@/lib/rsvp-schema";
import { Mask } from "./Mask";
import { BLESSINGS_UPDATED } from "./RsvpForm";

type Quote = { text: string; name: string; role: string };

/** Shown until the first guest leaves a blessing. */
const EMPTY_QUOTE: Quote = {
  text: "Aquí estarán todas sus palabras de bendición para nosotros. Cada mensaje, cada oración y cada buen deseo formará parte de la historia que comenzamos a escribir juntos. ¡Queremos leerte y guardar tus palabras en nuestro corazón!",
  name: "Marguin & María",
  role: "Sé el primero en dejarnos tu bendición",
};

const leaf = "pointer-events-none absolute hidden w-[22rem] max-w-none select-none opacity-25 text-on-band md:block";

/** Quote slider on a warm sand band, shown between the bridesmaids and groomsmen. */
export function Testimonials() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState<Quote[]>([]);

  // The words of blessing guests left in the RSVP form, newest first
  const load = useCallback(() => {
    fetch("/api/blessings", { cache: "no-store" })
      .then((r) => r.json() as Promise<{ blessings?: Blessing[] }>)
      .then(({ blessings = [] }) => {
        setLive(
          blessings.map((b) => ({
            text: b.blessing,
            name: b.name,
            role: b.attend === "yes" ? "Nos acompañará en la boda" : "Nos acompaña a la distancia",
          })),
        );
        setI(0);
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

  useEffect(() => {
    if (reduce || paused || quotes.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % quotes.length), 7000);
    return () => clearInterval(id);
  }, [reduce, paused, quotes.length]);

  const q = quotes[i % quotes.length];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Palabras del cortejo nupcial"
      className="relative overflow-hidden bg-band px-5 py-20 text-center text-on-band"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className={`${leaf} -left-24 top-0`} />
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className={`${leaf} -right-24 top-0 -scale-x-100`} />

      <div className="relative mx-auto grid max-w-5xl grid-cols-[auto_1fr_auto] items-start gap-2 md:gap-8">
        <span aria-hidden className="font-serif text-6xl font-black leading-[0.8] text-on-band/35 md:text-[9rem]">“</span>

        <div className="min-h-[19rem] md:min-h-[16rem]" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            >
              <p className="mx-auto max-w-3xl break-words pt-3 text-[15px] leading-relaxed md:text-base">{q.text}</p>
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
        </div>

        <span aria-hidden className="font-serif text-6xl font-black leading-[0.8] text-on-band/35 md:text-[9rem]">”</span>
      </div>

      <div className="relative mt-4 flex justify-center gap-2">
        {quotes.length > 1 && quotes.map((_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Mostrar cita ${n + 1} de ${quotes.length}`}
            aria-current={n === i}
            className="group grid h-6 w-9 cursor-pointer place-items-center"
          >
            <span className={`h-[3px] rounded-full transition-all duration-300 ${n === i ? "w-6 bg-on-band" : "w-5 bg-on-band/45 group-hover:bg-on-band/80"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
