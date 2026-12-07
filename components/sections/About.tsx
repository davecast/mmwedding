import Image from "next/image";
// Imported (not referenced by path) so replacing a photo changes its URL and skips old caches
import groom from "@/public/images/groom.jpg";
import bride from "@/public/images/bride.jpg";
import bible from "@/public/images/bible.jpg";
import { Reveal } from "../Reveal";
import { Mask } from "../Mask";

const people = [
  { name: "Marguin", role: "El novio", img: groom, side: "left", summaryQuote: `"María es la única y exclusiva flor que existe en el jardín de mi Corazón"`
    , quote: `
De niño siempre quise amar a una sola persona y casarme con ella... en pocos días ese niño está a punto de demostrarme que hablaba en serio
    `},
  { name: "María", role: "La novia", img: bride, side: "right", summaryQuote: `"Marguin, mi amado vido"`,  quote: ` 
Siempre soñé con un hombre que me amara y que amara a Dios sobre todo, ya por fin te encontré. 
Ese hombre con el cual formaré una familia.
    ` },
  { name: "Dios", role: "Cordón de tres dobleces", img: bible, side: "left", summaryQuote: "",
    quote: "Cristo es la ROCA en la que queremos fundamentar nuestra familia." },
] as const;

const quote =
  "Alguien me dijo una vez que «cuando conoces a la persona indicada, lo sabes». Pues yo simplemente lo supe: desde el primer momento conectamos de una forma que me hizo sentir plenitud.";

export function About() {
  return (
    <section className="relative overflow-hidden bg-paper px-5 py-24">
      <Mask src="/images/detailsleaf.svg" w={857} h={585} className="pointer-events-none absolute -right-20 top-24 hidden w-[32rem] max-w-none select-none opacity-35 md:block text-line" />
      <Mask src="/images/detailsleaf2.svg" w={424} h={398} className="pointer-events-none absolute -left-16 bottom-16 hidden w-72 max-w-none select-none opacity-35 md:block text-line" />

      <div className="relative mx-auto max-w-5xl">
        <Reveal from="fade" delay={0.1}>
          <h2 className="text-center font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] text-heading">¡Él se lo pidió y ella dijo que sí!</h2>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm">
          Estamos a punto de dar uno de los pasos más grandes de nuestra vida y estamos felices de que tu seas parte de esto, acompañanos en este día tan especial para nosotros y donde Dios es el centro. 
</p>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm">
          
Nuestra historia ha sido una marcada por el amor y la gracia de Dios, acompañanos este día a celebrar esta Unión donde una de las promesas de Dios se cumple en nuestras vidas.
          </p>
        </Reveal>

        <div className="mt-20 space-y-16 md:space-y-20">
          {people.map((p) => {
            const left = p.side === "left";
            return (
              <Reveal key={p.name} from={left ? "right" : "left"}>
                <div className={`flex flex-col md:w-[94%] md:items-start ${left ? "md:mr-auto md:flex-row" : "md:ml-auto md:flex-row-reverse"}`}>
                  <Image
                    src={p.img}
                    alt={`${p.name}, ${p.role}`}
                    width={600}
                    height={600}
                    sizes="(min-width: 768px) 430px, 100vw"
                    className="aspect-square w-full object-cover md:aspect-[5/6] md:w-[42%]"
                  />
                  <div
                    className={`framed framed-double relative z-10 -mt-8 px-10 py-14 text-center md:mt-14 md:w-[60%] md:px-14 md:py-16 ${
                      left ? "md:-ml-12" : "md:-mr-12"
                    }`}
                  >
                    <h3 className="text-4xl text-heading">{p.name}</h3>
                    <p className="mt-1 text-sm uppercase italic tracking-wide text-heading">{p.role}</p>
                    {p.summaryQuote && <p className="mx-auto mt-6 max-w-sm text-[15px] font-bold italic">{p.summaryQuote}</p>}
                    <p className="mx-auto mt-6 max-w-sm text-[15px]">{p.quote}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
