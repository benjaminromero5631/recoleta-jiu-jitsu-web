import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { disciplinas } from "@/data/content";

export default function Disciplinas() {
  return (
    <>
      <section id="disciplinas" className="py-20 px-4 bg-[#ECEAE5]">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <h2
              className="font-heading text-[#1A1A1A] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              Disciplinas
            </h2>
            <div className="w-12 h-0.5 bg-[#1A1A1A]/30 mb-12" aria-hidden="true" />
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {disciplinas.map((d, i) => (
              <AnimateIn key={d.id} delay={i * 70}>
                <div className="bg-[#F6F5F1] border border-[#D8D6D1] overflow-hidden transition-transform duration-150 active:scale-[0.98]">
                  {/* REFERENCIA: imagen temporal — reemplazar con foto real */}
                  <div className="relative w-full aspect-[16/9]">
                    <Image
                      src={d.imagen}
                      alt={d.nombre}
                      fill
                      className="object-cover img-reference"
                      sizes="(max-width: 640px) 100vw, 50vw"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3
                      className="font-heading text-[#1A1A1A] uppercase mb-3"
                      style={{ fontSize: "clamp(1.1rem, 3vw, 1.4rem)", letterSpacing: "0.02em" }}
                    >
                      {d.nombre}
                    </h3>
                    <p className="text-[#1A1A1A]/65 text-base leading-relaxed">{d.descripcion}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#ECEAE5] to-[#111111]" aria-hidden="true" />
    </>
  );
}
