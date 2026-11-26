import { atletas } from "@/data/content";

export default function Atletas() {
  return (
    <section id="atletas" className="py-20 px-4 bg-[#111]">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          {atletas.titulo}
        </h2>
        <div className="w-16 h-1 bg-white mb-8" aria-hidden="true" />
        <p className="text-white/70 text-lg leading-relaxed mb-12 max-w-2xl">
          {atletas.descripcion}
        </p>

        {atletas.lista.length === 0 && (
          <p className="text-white/40 text-sm italic">
            [PENDIENTE: agregar atletas y logros]
          </p>
        )}

        {atletas.lista.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {atletas.lista.map((a, i) => (
              <div key={i} className="border border-white/10 p-6">
                <p className="text-white font-bold">{a.nombre}</p>
                <p className="text-white/60 text-sm mt-1">{a.logro}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
