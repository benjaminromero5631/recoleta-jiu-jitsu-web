import { disciplinas } from "@/data/content";

export default function Disciplinas() {
  return (
    <section id="disciplinas" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-black uppercase tracking-tight mb-4">
          Disciplinas
        </h2>
        <div className="w-16 h-1 bg-black mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {disciplinas.map((d) => (
            <div
              key={d.id}
              className="border border-black/10 p-8 hover:border-black/30 transition-colors duration-200"
            >
              <span className="text-3xl mb-4 block" aria-hidden="true">
                {d.icono}
              </span>
              <h3 className="font-heading text-2xl font-black text-black uppercase tracking-tight mb-3">
                {d.nombre}
              </h3>
              <p className="text-black/70 leading-relaxed">{d.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
