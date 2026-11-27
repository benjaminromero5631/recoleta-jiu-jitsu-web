import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { historia } from "@/data/content";

export default function Historia() {
  return (
    <>
      <section id="historia" className="py-20 px-4 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimateIn delay={0}>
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
            </AnimateIn>

            {/* REFERENCIA: imagen temporal de Unsplash — reemplazar con foto real */}
            <AnimateIn delay={120} className="relative w-full aspect-[4/3] order-first md:order-last">
              <Image
                src="/images/historia/historia.jpg"
                alt="Ambiente del dojo de Recoleta Jiu-Jitsu"
                fill
                className="object-cover img-reference"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
              />
            </AnimateIn>
          </div>
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#111111] to-[#ECEAE5]" aria-hidden="true" />
    </>
  );
}
