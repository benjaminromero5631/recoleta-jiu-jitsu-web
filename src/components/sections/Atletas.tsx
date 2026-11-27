import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { atletas } from "@/data/content";

export default function Atletas() {
  return (
    <>
      <section id="atletas" className="py-20 px-4 bg-[#1A1A1A]">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <h2
              className="font-heading text-[#F2F0EB] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              {atletas.titulo}
            </h2>
            <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-8" aria-hidden="true" />
          </AnimateIn>

          <AnimateIn delay={80}>
            <p className="text-[#F2F0EB]/65 text-base leading-relaxed mb-12 max-w-2xl">
              {atletas.descripcion}
            </p>
          </AnimateIn>

          {atletas.lista.length === 0 ? (
            <p className="text-[#F2F0EB]/30 text-sm italic">[PENDIENTE: agregar atletas y logros]</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {atletas.lista.map((a, i) => (
                <AnimateIn key={i} delay={i * 70}>
                  <div className="bg-[#111111] border border-[#F2F0EB]/10 overflow-hidden transition-transform duration-150 active:scale-[0.98]">
                    {a.foto && (
                      <div className="relative w-full aspect-[4/3]">
                        <Image
                          src={a.foto}
                          alt={`Atleta ${a.nombre}`}
                          fill
                          className="object-cover img-reference"
                          sizes="(max-width: 640px) 100vw, 33vw"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <p className="text-[#F2F0EB] font-bold">{a.nombre}</p>
                      <p className="text-[#F2F0EB]/60 text-sm mt-1">{a.logro}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#1A1A1A] to-[#ECEAE5]" aria-hidden="true" />
    </>
  );
}
