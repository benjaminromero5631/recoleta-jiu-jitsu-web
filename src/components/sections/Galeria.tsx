import Image from "next/image";
import { galeria } from "@/data/content";

export default function Galeria() {
  return (
    <section id="galeria" className="py-20 px-4 bg-[#111]">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          {galeria.titulo}
        </h2>
        <div className="w-16 h-1 bg-white mb-12" aria-hidden="true" />

        {galeria.fotos.length === 0 ? (
          <p className="text-white/40 text-sm italic">
            [PENDIENTE: agregar fotos en public/images/galeria/ y actualizar content.ts]
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {galeria.fotos.map((foto, i) => (
              <div key={i} className="relative aspect-square overflow-hidden">
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 25vw"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
