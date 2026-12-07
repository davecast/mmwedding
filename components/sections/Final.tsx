import { Mask } from "../Mask";
import { GalleryGrid } from "../GalleryGrid";
import { Reveal } from "../Reveal";
import { RsvpForm } from "../RsvpForm";

export function Gallery() {
  return (
    <section id="gallery" className="bg-paper pb-16 pt-24">
      <h2 className="text-center font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] text-heading">Galería de la boda</h2>
      <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto mt-4 w-[189px] text-line" />
      <GalleryGrid />
    </section>
  );
}

/** Leaf pattern, a soft glow behind the card and a branch on each side. All follow the theme colours. */
function RsvpBackdrop() {
  const pattern = "url(/images/neela-pattern.png)";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <span className="absolute inset-0 bg-line opacity-20" style={{ maskImage: pattern, WebkitMaskImage: pattern, maskSize: "36rem", WebkitMaskSize: "36rem" }} />
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--line)_16%,transparent),transparent_62%)]" />
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className="absolute -right-24 -top-6 w-[22rem] text-line opacity-50 sm:w-[30rem] lg:-right-16 lg:w-[38rem]" />
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className="absolute -bottom-6 -left-24 w-[22rem] rotate-180 text-line opacity-50 sm:w-[30rem] lg:-left-16 lg:w-[38rem]" />
    </div>
  );
}

export function Rsvp() {
  return (
    <section id="rsvp" className="relative isolate overflow-hidden bg-paper-alt px-5 py-24 sm:py-28">
      <RsvpBackdrop />
      <Reveal from="down" className="mx-auto max-w-xl">
        <div className="framed space-y-6 px-7 py-10 sm:p-14">
          <div>
            <h2 className="text-center font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] text-heading">¿Nos acompañarás?</h2>
            <Mask src="/images/ourstory.svg" w={189} h={26} className="mx-auto mt-3 w-[189px] text-line" />
          </div>
          <RsvpForm />
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-deep px-5 pt-16 text-center text-sm text-on-deep/80">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-3">
        <p className="md:text-left">Lunes, 18 de Enero de 2027, 6:30 p. m.<br />Centro hípico Los Arenales<br />San Jacinto, Av 2 entre calle 5 y 6</p>
        <p className="font-serif text-3xl leading-tight text-on-deep">Marguin<br /><small className="text-lg italic text-line-deep">&amp;</small><br />María</p>
        <p className="md:text-right">Tel.: <a href="tel:+584143607801" className="underline decoration-line-deep/60 underline-offset-4 transition-colors hover:text-on-deep">+58 414 360 7801</a><br /><a href="mailto:losbracciobodas@gmail.com" className="underline decoration-line-deep/60 underline-offset-4 transition-colors hover:text-on-deep">losbracciobodas@gmail.com</a></p>
      </div>
      <p className="mt-12 border-t border-on-deep/15 py-5 text-xs">Desarrollado por{" "}
        <a href="https://www.instagram.com/davecast" target="_blank" rel="noopener noreferrer" className="underline decoration-line-deep/60 underline-offset-4 transition-colors hover:text-on-deep">davecast</a></p>
    </footer>
  );
}
