import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { profesores } from "@/data/content";

export default function Profesores() {
  const maestro = profesores.find((p) => p.destacado);
  const resto = profesores.filter((p) => !p.destacado);

  return (
    <>
      <section id="profesores" className="py-20 px-4 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <h2
              className="font-heading text-[#F2F0EB] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              Profesores
            </h2>
            <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-12" aria-hidden="true" />
          </AnimateIn>

          {maestro && (
            <AnimateIn delay={80} className="mb-16">
              <div className="bg-[#1A1A1A] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
                {/* REFERENCIA: imagen de ambiente — reemplazar con foto real */}
                <div className="relative w-32 h-32 sm:w-48 sm:h-48 shrink-0 mx-auto sm:mx-0 overflow-hidden">
                  <Image
                    src={maestro.imagenAmbiente}
                    alt="Imagen de ambiente — PENDIENTE: foto real del Mestre"
                    fill
                    className="object-cover img-reference"
                    sizes="192px"
                  />
                  <div className="absolute inset-0 flex items-end justify-center pb-2">
                    <span className="text-[#F2F0EB]/50 text-[10px] text-center leading-tight px-1">PENDIENTE: foto real</span>
                  </div>
                </div>
                <div>
                  <span className="text-[#F2F0EB]/40 text-xs uppercase tracking-widest block mb-1">{maestro.rol}</span>
                  <h3
                    className="font-heading text-[#F2F0EB] uppercase mb-1"
                    style={{ fontSize: "clamp(1.3rem, 4vw, 2rem)", letterSpacing: "0.02em" }}
                  >
                    {maestro.nombre}
                  </h3>
                  <p className="text-[#F2F0EB]/50 text-sm mb-4">{maestro.grado}</p>
                  {maestro.bio && (
                    <p className="text-[#F2F0EB]/65 text-base leading-relaxed">{maestro.bio}</p>
                  )}
                </div>
              </div>
            </AnimateIn>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {resto.map((p, i) => (
              <AnimateIn key={p.id} delay={i * 60}>
                <div className="bg-[#1A1A1A] overflow-hidden transition-transform duration-150 active:scale-[0.98]">
                  {/* REFERENCIA: imagen de ambiente — reemplazar con foto real */}
                  <div className="relative w-full aspect-square">
                    <Image
                      src={p.imagenAmbiente}
                      alt="Imagen de ambiente — PENDIENTE: foto real del instructor"
                      fill
                      className="object-cover img-reference"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-end justify-center pb-2 bg-gradient-to-t from-[#111111]/60 to-transparent">
                      <span className="text-[#F2F0EB]/50 text-[10px] text-center px-1">PENDIENTE: foto real</span>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <h3 className="font-heading text-[#F2F0EB] uppercase text-sm" style={{ letterSpacing: "0.02em" }}>
                      {p.nombre}
                    </h3>
                    <p className="text-[#F2F0EB]/40 text-xs mt-1">{p.grado}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#111111] to-[#1A1A1A]" aria-hidden="true" />
    </>
  );
}
