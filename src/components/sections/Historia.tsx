import { historia } from "@/data/content";

export default function Historia() {
  return (
    <section id="historia" className="py-20 px-4 bg-black">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-8">
          {historia.titulo}
        </h2>
        <div className="w-16 h-1 bg-white mb-8" aria-hidden="true" />
        <p className="text-white/70 text-lg leading-relaxed whitespace-pre-line">
          {historia.texto}
        </p>
      </div>
    </section>
  );
}
