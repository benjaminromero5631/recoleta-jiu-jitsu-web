import Image from "next/image";
import { profesores } from "@/data/content";

export default function Profesores() {
  const maestro = profesores.find((p) => p.destacado);
  const resto = profesores.filter((p) => !p.destacado);

  return (
    <section id="profesores" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          Profesores
        </h2>
        <div className="w-16 h-1 bg-white mb-12" aria-hidden="true" />

        {/* Maestro destacado */}
        {maestro && (
          <div className="mb-16 flex flex-col sm:flex-row gap-8 items-start">
            <div className="relative w-48 h-48 shrink-0 mx-auto sm:mx-0">
              <Image
                src={maestro.foto}
                alt={`Foto de ${maestro.nombre}`}
                fill
                className="object-cover grayscale"
                sizes="192px"
              />
            </div>
            <div>
              <span className="text-white/50 text-sm uppercase tracking-widest block mb-1">
                {maestro.rol}
              </span>
              <h3 className="font-heading text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-1">
                {maestro.nombre}
              </h3>
              <p className="text-white/60 text-sm mb-4">{maestro.grado}</p>
              {maestro.bio && (
                <p className="text-white/70 leading-relaxed">{maestro.bio}</p>
              )}
            </div>
          </div>
        )}

        {/* Otros profesores */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {resto.map((p) => (
            <div key={p.id} className="text-center">
              <div className="relative w-full aspect-square mb-3">
                <Image
                  src={p.foto}
                  alt={`Foto de ${p.nombre}`}
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                />
              </div>
              <h3 className="font-heading text-base font-black text-white uppercase tracking-tight">
                {p.nombre}
              </h3>
              <p className="text-white/50 text-xs mt-1">{p.grado}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
