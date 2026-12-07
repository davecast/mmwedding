"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** Fading photo slider in a framed box. Arrows and counter appear when there is more than one photo. */
export function TimelineGallery({
  slides = ["/images/date-two.jpg"],
  aspect = "1080 / 750",
  label = "Nuestras vacaciones",
  every,
}: {
  slides?: string[];
  /** CSS aspect-ratio of the box; photos are trimmed to fill it. */
  aspect?: string;
  label?: string;
  /** Change photo automatically every N seconds. Waits while hovered or focused. */
  every?: number;
}) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  // Depends on `i`, so pressing an arrow restarts the countdown
  useEffect(() => {
    if (!every || paused || reduce || slides.length < 2) return;
    const id = setTimeout(() => setI((v) => (v + 1) % slides.length), every * 1000);
    return () => clearTimeout(id);
  }, [i, every, paused, reduce, slides.length]);

  return (
    <div
      className="collage-tile bg-card p-2.5 sm:p-3"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: aspect }} role="group" aria-roledescription="carousel" aria-label={label}>
        {slides.map((src, n) => (
          <Image
            key={src}
            src={src}
            alt={`${label}, foto ${n + 1} de ${slides.length}`}
            fill
            sizes="(min-width: 896px) 520px, 90vw"
            aria-hidden={n !== i}
            className={`object-cover transition-opacity duration-500 ease-out ${n === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {slides.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Foto anterior" className="slider-btn left-3">‹</button>
            <button onClick={() => go(1)} aria-label="Foto siguiente" className="slider-btn right-3">›</button>
            {/* <span aria-live={every && !paused ? "off" : "polite"} className="absolute right-3 top-3 bg-deep/60 px-2.5 py-1 text-xs tabular-nums text-on-deep">
              {i + 1} / {slides.length}
            </span> */}
          </>
        )}
      </div>
    </div>
  );
}
