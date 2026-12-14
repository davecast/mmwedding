import Image, { type StaticImageData } from "next/image";
// Imported so replacing the file changes its URL and skips old caches
import godparentsPhoto from "@/public/images/pad.webp";
import officiantPhoto from "@/public/images/rafa.jpeg";
import darleyPhoto from "@/public/images/darley.jpg";
import ginellPhoto from "@/public/images/ginell.jpg";
import isaPhoto from "@/public/images/isa.jpg";
import marcePhoto from "@/public/images/marce.jpg";
import vickyPhoto from "@/public/images/vicky-2.jpg";
import yariPhoto from "@/public/images/yari.jpg";
import { ChampagneIcon, ChurchIcon } from "../Icons";
import { ParallaxSection } from "../ParallaxSection";
import { Testimonials } from "../Testimonials";
import { Reveal } from "../Reveal";
import { Mask } from "../Mask";

export function Invitation() {
  return (
    <ParallaxSection
      id="the-wedding"
      src="/images/invitation-background.jpg"
      overlay="bg-deep/65"
      className="edge-both px-5 pb-64 pt-44 text-on-deep"
    >
      <h2 className="text-center font-serif text-[clamp(2rem,3.6vw,3rem)]">Invitación</h2>
      <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto mt-4 w-[189px] text-line-deep" />

      <Reveal from="right" className="mx-auto mt-16 max-w-[880px]">
        <div className="invite relative flex flex-col text-center md:flex-row">
          {/* Two offset white frames, crossing like the template's */}
          <span aria-hidden className="pointer-events-none absolute -top-2.5 bottom-0 left-2.5 right-px border border-on-deep" />
          <span aria-hidden className="pointer-events-none absolute -bottom-2.5 left-0 -right-2.5 top-0 border border-on-deep" />

          <div className="relative flex items-center justify-center overflow-hidden px-5 py-8 md:w-[48%]">
            <div className="relative px-10 py-20 font-serif text-[clamp(4rem,8vw,6.5rem)] leading-[0.85] md:px-14 md:py-24">
              <Mask src="/images/invite-sprig.svg" w={173} h={154} className="pointer-events-none absolute right-2 top-4 w-24 max-w-none md:w-28 text-line-deep" />
              <Mask src="/images/invite-sprig.svg" w={173} h={154} className="pointer-events-none absolute bottom-0 left-0 w-24 max-w-none rotate-180 md:w-28 text-line-deep" />
              <span className="relative block">Anota</span>
              <small className="relative block py-2 font-serif text-[1.35rem] uppercase leading-none tracking-normal">la</small>
              <span className="relative block">Fecha</span>
            </div>
          </div>

          <div className="flex flex-col bg-accent/85 px-8 py-10 text-on-accent md:w-[52%]">
            <h3 className="font-serif text-[clamp(1.9rem,3.2vw,2.5rem)] text-on-accent">
              Marguin <small className="text-[0.55em] italic">&amp;</small> María
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-[13px] uppercase leading-relaxed">Tienen el honor de invitarte a su boda</p>

            <div className="relative my-5 py-10 font-serif">
              <Mask src="/images/separatostop.svg" w={126} h={17} className="absolute left-1/2 top-0 w-32 -translate-x-1/2 text-on-accent" />
              <p className="text-[clamp(1.5rem,2.6vw,2rem)] font-medium">18 de Enero de 2027</p>
              <p className="text-xl">a las 6:30 p. m.</p>
              <Mask src="/images/separatostop.svg" w={126} h={17} className="absolute bottom-0 left-1/2 w-32 -translate-x-1/2 -scale-y-100 text-on-accent" />
            </div>

            <p className="text-[13px] uppercase leading-relaxed">Centro hípico Los Arenales<br />San Jacinto, Av 2 entre calle 5 y 6</p>
            <p className="mt-3 font-serif text-xl">Recepción a continuación</p>
          </div>
        </div>
      </Reveal>
    </ParallaxSection>
  );
}

const VENUE = { place: "Centro Hípico Los Arenales", addr: "Maracaibo, Venezuela", coords: "10.712796, -71.635421" };
const MAP_LINK =
  "https://www.google.com/maps/place/Centro+H%C3%ADpico+Los+Arenales/@10.7127956,-71.6354212,17z/data=!3m1!4b1!4m6!3m5!1s0x8e899ec25cabffff:0xa0d62d6355c33257!8m2!3d10.7127956!4d-71.6354212!16s%2Fg%2F11sskr5hsh";

const events = [
  // { title: "Ceremonia", time: "3:00 p. m.", Icon: ChurchIcon, ...VENUE },
  { title: "Recepción", time: "6:30 p. m.", Icon: ChampagneIcon, ...VENUE },
];

export function Location() {
  return (
    <section id="location" className="bg-paper px-5 pb-28 pt-24">
      <h2 className="text-center font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] text-heading">Ubicación</h2>
      <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto mt-4 w-[189px] text-line" />

      <div className="mx-auto mt-16 flex max-w-6xl flex-col md:flex-row md:items-start">
        <Reveal from="right" className="relative z-10 md:mt-[7.4%] md:w-[36.5%]">
          <div className="accent-panel panel-double relative px-8 py-12 text-center sm:px-12">
            {events.map((e, i) => (
              <div key={e.title}>
                {i > 0 && <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto my-9 w-36 text-on-accent/70" />}
                {/* Wraps the icon above the title when the card is narrow, so text stays inside the frames */}
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
                  <e.Icon className="size-14 shrink-0 text-on-accent/60" />
                  <div className="text-left">
                    <h3 className="text-[clamp(2rem,3.2vw,2.75rem)] leading-none">{e.title}</h3>
                    <p className="mt-1 font-serif text-2xl">{e.time}</p>
                  </div>
                </div>
                <p className="mt-6 text-xl">{e.place}</p>
                <p className="mt-1 text-[15px] italic leading-relaxed">{e.addr}</p>
              </div>
            ))}
            <a href={MAP_LINK} target="_blank" rel="noreferrer" className="mt-8 inline-block text-sm uppercase tracking-[0.2em] underline underline-offset-4">
              Cómo llegar
            </a>
          </div>
        </Reveal>

        <Reveal from="left" delay={0.1} className="mt-8 md:-ml-[14.7%] md:mt-0 md:flex md:w-[78%] md:flex-col md:self-stretch">
          {/* Static map: pointer events off so it never captures scroll or drag */}
          <a
            href={MAP_LINK}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir ${VENUE.place} en Google Maps`}
            className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heading"
          >
            <iframe
              title="Mapa del Centro Hípico Los Arenales, Maracaibo"
              tabIndex={-1}
              loading="lazy"
              className="pointer-events-none aspect-[1338/797] w-full border-0 grayscale-[0.6] sepia-[0.15]"
              src="https://maps.google.com/maps?q=10.7127956,-71.6354212&z=16&hl=es&output=embed"
            />
            {/* The map is centred on the venue, so this pin's tip sits on it */}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
              <span className="whitespace-nowrap bg-deep px-3 py-1.5 text-xs text-on-deep shadow-lg">{VENUE.place}</span>
              <svg viewBox="0 0 24 32" className="mt-1 h-10 w-[30px] drop-shadow-md">
                <path d="M12 0C5.4 0 0 5.3 0 11.8 0 20.5 12 32 12 32s12-11.5 12-20.2C24 5.3 18.6 0 12 0z" fill="var(--accent)" />
                <circle cx="12" cy="12" r="4.5" fill="var(--on-accent)" />
              </svg>
            </div>
            <span aria-hidden className="absolute bottom-3 right-3 bg-deep px-3 py-2 text-xs uppercase tracking-[0.2em] text-on-deep shadow-lg transition-colors duration-200 group-hover:bg-accent group-hover:text-on-accent">
              Abrir en Google Maps
            </span>
          </a>
          {/* Line from the map's bottom edge down to the RSVP button (page centre = 36.2% of this column) */}
          <span aria-hidden className="relative hidden flex-1 md:block">
            <span className="absolute inset-y-0 left-[36.15%] w-px bg-line" />
          </span>
        </Reveal>
      </div>

      <Reveal className="flex flex-col items-center">
        <span aria-hidden className="h-16 w-px bg-line md:h-12" />
        <a href="#rsvp" className="btn mt-2">Confirmar asistencia</a>
      </Reveal>
    </section>
  );
}

type Member = { img: StaticImageData; name: string; role: string };

// Shown in this order
const bridesmaids: Member[] = [
  { img: darleyPhoto, name: "Darley", role: "Dama de honor" },
  { img: yariPhoto, name: "Yaritza", role: "Dama de honor" },
  { img: marcePhoto, name: "Marcela", role: "Dama de honor" },
  { img: isaPhoto, name: "Isabel", role: "Dama de honor" },
  { img: vickyPhoto, name: "Vicky", role: "Dama de honor" },
  { img: ginellPhoto, name: "Ginell", role: "Dama de honor" },
];

/** The godparents. Fill in `names` to show them under the title. */
const GODPARENTS = {
  names: "",
  message:
    "Sentimos una profunda admiración y respeto, ustedes son un ejemplo a seguir y nuestra cobertura. Son ejemplo de Servicio, amor y fidelidad al Señor y han sido parte de nuestra formación como personas,discípulos y servidores de Cristo. Les amamos profundamente.",
};

function Heading({ children }: { children: string }) {
  return (
    <>
      <h2 className="text-center font-serif text-[clamp(2rem,3.6vw,3rem)]">{children}</h2>
      <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto mt-4 w-[189px] text-line-deep" />
    </>
  );
}

// Flex rather than grid, so an incomplete last row stays centred
function Grid({ people }: { people: Member[] }) {
  return (
    <div className="mx-auto mt-14 flex max-w-6xl flex-wrap justify-center gap-5">
      {people.map((m, i) => (
        <Reveal key={m.name} from="down" delay={(i % 3) * 0.1} className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
          <figure tabIndex={0} className="group relative overflow-hidden outline-offset-4">
            <Image
              src={m.img}
              alt={`${m.name}, ${m.role}`}
              width={600}
              height={600}
              sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
              className="aspect-square w-full object-cover"
            />

            {/* Touch and small screens: a plain caption over the photo */}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-5 pt-16 text-center md:hidden">
              <h3 className="text-xl">{m.name}</h3>
              <p className="text-[11px] uppercase tracking-[0.25em] text-on-deep/80">{m.role}</p>
            </figcaption>

            {/* Desktop hover or keyboard focus: a frosted card with the person's name and role */}
            <div
              className="member-card absolute inset-0 hidden flex-col items-center justify-center bg-card/85 text-center opacity-0 backdrop-blur-md transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus:opacity-100 group-focus-within:opacity-100 md:flex"
              aria-hidden
            >
              <p className="font-serif text-[clamp(1.6rem,2.5vw,2.25rem)] leading-tight text-heading">{m.name}</p>
              <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-ink">{m.role}</p>
            </div>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

/** One large portrait with a few words: the full photo is shown, never cropped. */
function Godparents() {
  return (
    <section id="padrinos" className="relative overflow-hidden bg-deep px-5 py-24 text-on-deep">
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className="pointer-events-none absolute -right-28 top-10 hidden w-[32rem] max-w-none select-none text-line-deep opacity-25 md:block" />
      <Mask src="/images/detailsleaf2.svg" w={424} h={398} className="pointer-events-none absolute -left-16 bottom-6 hidden w-72 max-w-none select-none text-line-deep opacity-25 md:block" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[5fr_6fr] md:gap-20">
        <Reveal from="right" className="mx-auto w-full max-w-sm md:max-w-none">
          {/* Offset frame behind the portrait, like the invitation card */}
          <div className="relative">
            <span aria-hidden className="absolute -bottom-3 -right-3 left-3 top-3 border border-line-deep" />
            <Image
              src={godparentsPhoto}
              alt="Los padrinos de Marguin y María"
              sizes="(min-width: 768px) 430px, 90vw"
              className="relative h-auto w-full"
            />
          </div>
        </Reveal>

        <Reveal from="left" delay={0.1} className="text-center">
          <Heading>Nuestros padrinos</Heading>
          {GODPARENTS.names && <p className="mt-8 font-serif text-3xl">{GODPARENTS.names}</p>}
          <p className="mx-auto mt-8 max-w-md text-[15px] leading-relaxed text-on-deep/90">{GODPARENTS.message}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** The friend who will bless the union. Edit the words here. */
const OFFICIANT = {
  title: "Quien bendice nuestra unión",
  quote: "Tu matrimonio es un gran ejemplo para nosotros",
  paragraphs: [
    "Estimamos mucho tu amistad incondicional, y que junto con tu esposa hayas sido de mucho apoyo y ejemplo para nosotros, tu matrimonio es uno que admiramos y tenemos como referente.",
    "De verdad es un honor que seas tú, de la mano de Dios, quien bendiga nuestra unión y nuestra futura familia.",
  ],
};

/** Text on the left, portrait on the right (on phones the portrait comes first). */
function Officiant() {
  return (
    <section id="rafa" className="relative overflow-hidden bg-paper-alt px-5 py-24">
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className="pointer-events-none absolute -left-28 top-10 hidden w-[32rem] max-w-none -scale-x-100 select-none text-line opacity-30 md:block" />
      <Mask src="/images/detailsleaf2.svg" w={424} h={398} className="pointer-events-none absolute -right-16 bottom-6 hidden w-72 max-w-none -scale-x-100 select-none text-line opacity-30 md:block" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[6fr_5fr] md:gap-20">
        <Reveal from="right" className="mx-auto w-full max-w-sm md:order-last md:max-w-none">
          {/* Offset frame behind the portrait, mirrored from the godparents */}
          <div className="relative">
            <span aria-hidden className="absolute -bottom-3 -left-3 right-3 top-3 border border-line" />
            <Image src={officiantPhoto} alt="Rafa, quien bendice la unión de Marguin y María" sizes="(min-width: 768px) 430px, 90vw" className="relative h-auto w-full" />
          </div>
        </Reveal>

        <Reveal from="left" delay={0.1} className="text-center">
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] text-heading">{OFFICIANT.title}</h2>
          <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto mt-4 w-[189px] text-line" />
          <h3 className="mx-auto mt-8 max-w-md font-serif text-2xl italic leading-snug text-heading">“{OFFICIANT.quote}”</h3>
          {OFFICIANT.paragraphs.map((p) => (
            <p key={p} className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed">{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Bridesmaids, a quote band, the godparents, then the friend who blesses the union. */
export function Party() {
  return (
    <>
      <ParallaxSection
        id="bridesmaids"
        src="/images/our-story-background-img.jpg"
        overlay="bg-deep/80"
        className="px-5 pb-24 pt-24 text-on-deep"
      >
        <Heading>Damas de honor</Heading>
        <Grid people={bridesmaids} />
      </ParallaxSection>

      <Testimonials />

      <Godparents />

      <Officiant />
    </>
  );
}
