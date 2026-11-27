import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { galeria } from "@/data/content";

export default function Galeria() {
  return (
    <>
      <section id="galeria" className="py-20 px-4 bg-[#1A1A1A]">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <h2
              className="font-heading text-[#F2F0EB] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              {galeria.titulo}
            </h2>
            <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-12" aria-hidden="true" />
          </AnimateIn>

          {galeria.fotos.length === 0 ? (
            <p className="text-[#F2F0EB]/30 text-sm italic">
              [PENDIENTE: agregar fotos en public/images/galeria/ y actualizar content.ts]
            </p>
          ) : (
            /* REFERENCIA: imagenes temporales de Unsplash — reemplazar con fotos reales */
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {galeria.fotos.map((foto, i) => (
                <AnimateIn key={i} delay={i * 60}>
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      className="object-cover img-reference hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, 33vw"
                      loading="lazy"
                    />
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
