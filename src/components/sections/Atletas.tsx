import { atletas } from "@/data/content";

export default function Atletas() {
  return (
    <>
      <section id="atletas" className="py-20 px-4 bg-[#1A1A1A]">
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-heading text-[#F2F0EB] uppercase mb-4"
            style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
          >
            {atletas.titulo}
          </h2>
          <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-8" aria-hidden="true" />
          <p className="text-[#F2F0EB]/65 text-base leading-relaxed mb-12 max-w-2xl">
            {atletas.descripcion}
          </p>

          {atletas.lista.length === 0 && (
            <p className="text-[#F2F0EB]/30 text-sm italic">
              [PENDIENTE: agregar atletas y logros]
            </p>
          )}

          {atletas.lista.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {atletas.lista.map((a, i) => (
                <div key={i} className="border border-[#F2F0EB]/10 p-6">
                  <p className="text-[#F2F0EB] font-semibold">{a.nombre}</p>
                  <p className="text-[#F2F0EB]/50 text-sm mt-1">{a.logro}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Transicion atletas → horarios */}
      <div className="h-8 bg-gradient-to-b from-[#1A1A1A] to-[#ECEAE5]" aria-hidden="true" />
    </>
  );
}
