import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "../Reveal";
import { StoryTitle } from "../StoryTitle";
import { Depth, Stage } from "../Stage";
import { TimelineGallery } from "../TimelineGallery";
import { Mask } from "../Mask";

/** Slideshow in the 2026 stage. Add or remove file names here. */
const PROPOSAL_PHOTOS = ["date-four-2.jpg", "date-four-3.jpeg", "date-four-4.jpeg", "date-four-5.jpeg", "date-four-6.jpeg", "date-four-7.jpeg"].map(
  (file) => `/images/${file}`,
);

/** Collage layout: items overlap in one grid cell, so the stage is exactly as tall as its lowest item. */
const STAGE =
  "relative mt-[calc(var(--timeline-gap)+9px)] flex flex-col gap-4 md:grid md:grid-cols-[minmax(0,1fr)] md:items-start md:gap-0 md:*:[grid-area:1/1]";

/**
 * Year in a double, offset frame with a stem running down into the collage.
 * mt: space above, in Tailwind steps ("10" = 2.5rem). Default --timeline-gap, the same as the line below.
 * h: length of the line above, any CSS length. Default follows mt so the line stays connected.
 */
function Year({ children, first, mt, h }: { children: string; first?: boolean; mt?: string; h?: string }) {
  const marginTop = mt ? `calc(var(--spacing) * ${mt})` : first ? "0px" : "var(--timeline-gap)";
  const height = h ?? `calc(${marginTop} + 2.5rem)`;
  return (
    <Reveal from="down" className="relative flex justify-center" style={{ marginTop }}>
      {!first && <span aria-hidden className="absolute bottom-full left-1/2 -z-10 w-px bg-line" style={{ height }} />}
      <div className="year-box relative">
        <span className="block px-10 py-1.5 font-serif text-3xl text-heading">{children}</span>
      </div>
    </Reveal>
  );
}

/** White-bordered photo. Lifts slightly on hover (hover-capable devices only). */
function Photo({ src, alt, w, h, className = "", priority, crop }: { src: string; alt: string; w: number; h: number; className?: string; priority?: boolean; crop?: boolean }) {
  return (
    <div className={`collage-tile bg-card p-2.5 sm:p-3 ${className}`}>
      {/* crop: trim the photo to the w/h slot so a taller file can't spill into the next stage */}
      <Image src={src} alt={alt} width={w} height={h} priority={priority} style={crop ? { aspectRatio: `${w} / ${h}` } : undefined} className={`block h-auto w-full object-cover ${crop ? "object-top" : ""}`} />
    </div>
  );
}

function DateTag({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div className={`collage-tile bg-card p-2.5 sm:p-3 ${className}`}>
      <div className="accent-panel panel-double relative px-7 py-5 text-center font-serif text-xl sm:text-2xl md:text-xl lg:text-2xl">{children}</div>
    </div>
  );
}

function Card({ title, children, highlight, className = "" }: { title: string; children: ReactNode; highlight?: string; className?: string }) {
  return (
    <div className={`collage-tile bg-card p-2.5 sm:p-3 ${className}`}>
      <div className="accent-panel panel-double relative px-8 py-10 text-center sm:px-10">
        <h4 className="text-2xl sm:text-[1.7rem]">{title}</h4>
        <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto my-4 w-32 text-on-accent/70" />
        <p className="text-sm leading-relaxed text-on-accent/95">{children}</p>
        {highlight && <p className="mt-4 text-sm font-semibold leading-relaxed">{highlight}</p>}
      </div>
    </div>
  );
}

/** Diamond ring with sparkle rays, drawn to match the template's icon. */
function RingIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M32 2v6M16 10l4 4M48 10l-4 4M6 24h6M52 24h6" />
      <path d="M23 21h18l4 7-13 8-13-8z" />
      <path d="M19 28l13 8 13-8" />
      <circle cx="32" cy="58" r="17" />
      <circle cx="32" cy="58" r="10" />
    </svg>
  );
}

function Leaf({ which, className }: { which: 1 | 2; className: string }) {
  return which === 1 ? (
    <Mask src="/images/detailsleaf.svg" w={857} h={585} className={`pointer-events-none absolute hidden max-w-none select-none text-line opacity-40 md:block ${className}`} />
  ) : (
    <Mask src="/images/detailsleaf2.svg" w={424} h={398} className={`pointer-events-none absolute hidden max-w-none select-none text-line opacity-40 md:block ${className}`} />
  );
}


export function Story() {
  return (
    <>
      <StoryTitle />

      <section id="loveline" className="[--timeline-gap:5rem] relative isolate overflow-hidden bg-paper px-5 pb-36 pt-20">
        <div className="mx-auto max-w-4xl">
          {/* 2021 */}
          <Year first>2021</Year>
          <Stage className={STAGE}>
            <Leaf which={1} className="-right-40 -top-12 w-[34rem]" />
            <Leaf which={2} className="-bottom-10 -left-52 w-[26rem]" />
            <Reveal from="right" className="relative md:ml-0 md:mt-0 md:w-[54.5%]">
              <Depth d={-4}><Photo src="/images/date-one-2.jpg" alt="Marguin y María en la playa" w={600} h={600} /></Depth>
            </Reveal>
            <Reveal from="left" delay={0.1} className="relative md:ml-[49.6%] md:mt-[9.59%] md:w-[50.4%]">
              <Depth d={6}><Photo src="/images/date-one-3.jpg" alt="Su primer beso" w={600} h={818} crop /></Depth>
            </Reveal>
            <Reveal from="fade" delay={0.25} className="relative z-10 self-start md:ml-[48%] md:mt-0 md:w-[28.5%]">
              <Depth d={3}><DateTag>26 de septiembre, 3 de abril</DateTag></Depth>
            </Reveal>
            <Reveal delay={0.15} className="relative z-10 md:ml-[6%] md:mt-[43.07%] md:w-[49%]">
              <Depth d={-6}><Card title="Nuestro primer cumpleaños juntos">
                La timidez era muy evidente en nosotros, estos momentos fueron los primeros en el cumpleaños de ambos y queríamos dar lo mejor en compañía del momento especial del otro.
              </Card></Depth>
            </Reveal>
          </Stage>

          {/* 2023 */}
          <div>
            <Year>2023</Year>
            <Stage className={STAGE}>
              <Leaf which={2} className="-left-56 top-0 w-[22rem] -scale-x-100" />
              <Reveal from="right" className="relative md:ml-0 md:mt-0 md:w-[58%]">
                <Depth d={-3}><TimelineGallery /></Depth>
              </Reveal>
              <Reveal delay={0.15} className="relative z-10 md:ml-[50%] md:mt-[6.6%] md:w-[48%]">
                <Depth d={5}><Card title="El primer te Amo!" highlight="“Esa noche María no podía dormir de la felicidad”">
                  En este día, una despedida se convirtió en un momento tan especial que fue sellado con el primer te amo de Marguin a María.
                </Card></Depth>
              </Reveal>
            </Stage>
          </div>

          {/* 2025 */}
          <div>
            <Year>2025</Year>
            <Stage className={STAGE}>
              <Leaf which={2} className="-left-56 top-10 w-[22rem] -scale-x-100" />
              {/* Two vertical photos: swap each src for your own picture */}
              <Reveal from="right" className="relative md:ml-0 md:mt-0 md:w-[52%]">
                <Depth d={-3}><Photo src="/images/date-three-2.jpg" alt="Marguin y María en 2024, foto 1" w={600} h={818} crop /></Depth>
              </Reveal>
              <Reveal from="left" delay={0.1} className="relative md:ml-[49%] md:mt-[11%] md:w-[48%]">
                <Depth d={4}><Photo src="/images/date-three.jpg" alt="Marguin y María en 2024, foto 2" w={600} h={818} crop /></Depth>
              </Reveal>
              <Reveal delay={0.15} className="relative z-10 md:ml-[5%] md:mt-[48%] md:w-[52%]">
                <Depth d={-5}><Card title="Nuestro primer viaje juntos" highlight="“Posdata: María se moría de frío”">
                Un viaje Marcado como el primero de otros por venir, nos divertimos en estos días de viaje junto al equipo de jóvenes.
                </Card></Depth>
              </Reveal>
            </Stage>
          </div>

          {/* 2026 */}
          <div>
            <Year>2026</Year>
            <Stage className={STAGE}>
              <Leaf which={1} className="-right-44 top-[40%] w-[30rem]" />
              <Reveal from="right" className="relative md:ml-0 md:mt-[22.22%] md:w-[52%]">
                <Depth d={-2}><Photo src="/images/date-four.jpeg" alt="La propuesta" w={600} h={800} /></Depth>
              </Reveal>
              <Reveal from="left" delay={0.1} className="relative md:ml-[50%] md:mt-0 md:w-[50%]">
                <Depth d={4}><TimelineGallery slides={PROPOSAL_PHOTOS} aspect="600 / 818" label="Fotos de la propuesta" every={4} /></Depth>
              </Reveal>
              <Reveal from="fade" delay={0.25} className="relative z-10 self-start md:ml-[58%] md:mt-[-3.03%] md:w-[30%]">
                <Depth d={3}><DateTag>7 noviembre</DateTag></Depth>
              </Reveal>
              <Reveal delay={0.15} className="relative z-10 md:ml-[36%] md:mt-[57.57%] md:w-[55%]">
                <Depth d={-5}><Card title="DIJO QUE SIIII!!!" >
                El gran día llegó. 
La pregunta que por meses planifique, de verdad estaba nervioso y casi tartamudo al hablar. 

Cuando le vi venir el tiempo se detuvo, las olas de la playa se silenciaron y los testigos del momento desaparecieron por un instante. Sólo éramos ella y yo, 2 personas que hace 5 años sólo eran amigos ahora estaban a punto de Comprometerse para siempre. Yo pregunté y ella Dijo que si.
                </Card></Depth>
              </Reveal>
            </Stage>
          </div>

          <Reveal className="relative mt-[var(--timeline-gap)] flex flex-col items-center text-center">
            <span aria-hidden className="absolute bottom-full left-1/2 -z-10 h-[calc(var(--timeline-gap)+2.5rem)] w-px bg-line" />
            <RingIcon className="mt-5 w-14 text-line/60" />
            <p className="mt-3 font-serif text-[clamp(1.2rem,2.4vw,1.75rem)] uppercase leading-none text-gold-ink">Aquí comienza nuestro</p>
            <p className="mt-3 font-serif text-[clamp(3.25rem,8.5vw,5.5rem)] font-bold uppercase leading-[0.92] text-gold-ink">
              Para<br />siempre
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
