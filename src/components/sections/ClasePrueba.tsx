import { clasePrueba, siteConfig } from "@/data/content";

export default function ClasePrueba() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappTexto)}`;
  const instagramHref = `https://instagram.com/${siteConfig.instagram}`;

  return (
    <section id="clase-gratis" className="py-20 px-4 bg-black">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          {clasePrueba.titulo}
        </h2>
        <div className="w-16 h-1 bg-white mb-8 mx-auto" aria-hidden="true" />
        <p className="text-white/70 text-lg mb-10">{clasePrueba.descripcion}</p>

        <div className="text-left mb-10 max-w-sm mx-auto">
          <h3 className="font-bold text-white uppercase tracking-wide text-sm mb-3">
            Que ropa llevar
          </h3>
          <ul className="space-y-2">
            {clasePrueba.requisitosRopa.map((req, i) => (
              <li key={i} className="text-white/70 flex gap-2 text-sm">
                <span aria-hidden="true" className="text-white/40">
                  —
                </span>
                {req}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-white/60 text-sm mb-8">{clasePrueba.comoReservar}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-8 bg-white text-black font-bold uppercase tracking-wide text-sm hover:bg-white/90 transition-colors duration-200"
          >
            Reservar por WhatsApp
          </a>
          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-8 border-2 border-white text-white font-bold uppercase tracking-wide text-sm hover:bg-white/10 transition-colors duration-200"
          >
            Reservar por Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
