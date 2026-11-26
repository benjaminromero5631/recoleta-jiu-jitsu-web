import { profesores } from "@/data/content";

export default function Profesores() {
  const maestro = profesores.find((p) => p.destacado);
  const resto = profesores.filter((p) => !p.destacado);

  return (
    <>
      <section id="profesores" className="py-20 px-4 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-heading text-[#F2F0EB] uppercase mb-4"
            style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
          >
            Profesores
          </h2>
          <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-12" aria-hidden="true" />

          {/* Maestro destacado */}
          {maestro && (
            <div className="mb-16 bg-[#1A1A1A] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
              {/* Placeholder foto sin cara */}
              <div className="relative w-32 h-32 sm:w-48 sm:h-48 shrink-0 bg-[#2A2A2A] flex flex-col items-center justify-center mx-auto sm:mx-0">
                <span className="text-[#F2F0EB]/20 text-xs text-center px-2">PENDIENTE: foto real</span>
              </div>
              <div>
                <span className="text-[#F2F0EB]/40 text-xs uppercase tracking-widest block mb-1">
                  {maestro.rol}
                </span>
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
          )}

          {/* Otros profesores */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {resto.map((p) => (
              <div key={p.id} className="bg-[#1A1A1A] p-4 text-center">
                {/* Placeholder foto sin cara */}
                <div className="w-full aspect-square mb-3 bg-[#2A2A2A] flex items-center justify-center">
                  <span className="text-[#F2F0EB]/20 text-xs text-center px-1">PENDIENTE: foto real</span>
                </div>
                <h3
                  className="font-heading text-[#F2F0EB] uppercase text-sm"
                  style={{ letterSpacing: "0.02em" }}
                >
                  {p.nombre}
                </h3>
                <p className="text-[#F2F0EB]/40 text-xs mt-1">{p.grado}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transicion profesores → atletas */}
      <div className="h-8 bg-gradient-to-b from-[#111111] to-[#1A1A1A]" aria-hidden="true" />
    </>
  );
}
