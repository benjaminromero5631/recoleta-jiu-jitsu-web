import Image from "next/image";
import { historia } from "@/data/content";

export default function Historia() {
  return (
    <>
      {/* Transicion hero → historia */}
      <div className="h-8 bg-gradient-to-b from-[#111111] to-[#111111]" aria-hidden="true" />

      <section id="historia" className="py-20 px-4 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Imagen — REFERENCIA: imagen temporal de Unsplash */}
            <div className="relative w-full aspect-[4/3] order-first md:order-last">
              <Image
                src="/images/historia/historia.jpg"
                alt="Ambiente del dojo de Recoleta Jiu-Jitsu"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
              />
            </div>

            {/* Texto */}
            <div>
              <h2
                className="font-heading text-[#F2F0EB] uppercase mb-6"
                style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
              >
                {historia.titulo}
              </h2>
              <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-6" aria-hidden="true" />
              <p className="text-[#F2F0EB]/65 text-base leading-relaxed whitespace-pre-line">
                {historia.texto}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transicion historia → disciplinas */}
      <div className="h-8 bg-gradient-to-b from-[#111111] to-[#ECEAE5]" aria-hidden="true" />
    </>
  );
}
