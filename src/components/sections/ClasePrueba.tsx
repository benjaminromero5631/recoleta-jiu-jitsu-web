import AnimateIn from "@/components/ui/AnimateIn";
import { clasePrueba, siteConfig } from "@/data/content";

export default function ClasePrueba() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappTexto)}`;
  const instagramHref = `https://instagram.com/${siteConfig.instagram}`;

  return (
    <>
      <section id="clase-gratis" className="py-20 px-4 bg-[#111111]">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <h2
              className="font-heading text-[#F2F0EB] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              {clasePrueba.titulo}
            </h2>
            <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-8 mx-auto" aria-hidden="true" />
            <p className="text-[#F2F0EB]/65 text-base leading-relaxed mb-10">{clasePrueba.descripcion}</p>

            <div className="text-left mb-10 max-w-sm mx-auto">
              <h3 className="font-bold text-[#F2F0EB] uppercase tracking-wide text-sm mb-3">Que ropa llevar</h3>
              <ul className="space-y-2">
                {clasePrueba.requisitosRopa.map((req, i) => (
                  <li key={i} className="text-[#F2F0EB]/65 flex gap-2 text-sm leading-relaxed">
                    <span aria-hidden="true" className="text-[#F2F0EB]/30 shrink-0">—</span>
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[#F2F0EB]/50 text-sm mb-8 leading-relaxed">{clasePrueba.comoReservar}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-6 bg-[#F2F0EB] text-[#111111] font-bold uppercase tracking-wide text-sm hover:bg-[#F2F0EB]/90 transition-colors duration-200"
              >
                Reservar por WhatsApp
              </a>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-6 border border-[#F2F0EB]/40 text-[#F2F0EB] font-bold uppercase tracking-wide text-sm hover:bg-[#F2F0EB]/10 transition-colors duration-200"
              >
                Reservar por Instagram
              </a>
            </div>
          </AnimateIn>
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#111111] to-[#1A1A1A]" aria-hidden="true" />
    </>
  );
}
