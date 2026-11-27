import AnimateIn from "@/components/ui/AnimateIn";
import { siteConfig } from "@/data/content";

export default function Contacto() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappTexto)}`;
  const instagramHref = `https://instagram.com/${siteConfig.instagram}`;

  return (
    <footer
      id="contacto"
      className="py-20 px-4 bg-[#111111]"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 5rem)" }}
    >
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <h2
            className="font-heading text-[#F2F0EB] uppercase mb-4"
            style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
          >
            Contacto
          </h2>
          <div className="w-12 h-0.5 bg-[#F2F0EB]/30 mb-12" aria-hidden="true" />
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
          <AnimateIn delay={80}>
            <address className="not-italic space-y-6">
              <div>
                <p className="text-[#F2F0EB]/40 text-xs uppercase tracking-widest mb-1">Direccion</p>
                <p className="text-[#F2F0EB] text-base leading-relaxed">{siteConfig.direccion}</p>
              </div>

              <div>
                <p className="text-[#F2F0EB]/40 text-xs uppercase tracking-widest mb-2">Contacto</p>
                <div className="flex flex-col gap-1">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-[#F2F0EB] hover:text-[#F2F0EB]/70 transition-colors duration-200 min-h-[44px] text-base"
                  >
                    <span className="text-lg" aria-hidden="true">📱</span>
                    WhatsApp
                  </a>
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-[#F2F0EB] hover:text-[#F2F0EB]/70 transition-colors duration-200 min-h-[44px] text-base"
                  >
                    <span className="text-lg" aria-hidden="true">📷</span>
                    @{siteConfig.instagram}
                  </a>
                </div>
              </div>
            </address>
          </AnimateIn>

          <AnimateIn delay={160}>
            <p className="text-[#F2F0EB]/40 text-xs uppercase tracking-widest mb-2">Ubicacion</p>
            {siteConfig.googleMapsUrl.startsWith("http") ? (
              <iframe
                src={siteConfig.googleMapsUrl}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicacion Recoleta Jiu-Jitsu"
                className="w-full h-64"
              />
            ) : (
              <div className="w-full h-48 bg-[#1A1A1A] flex items-center justify-center">
                <p className="text-[#F2F0EB]/30 text-sm text-center px-4">
                  [PENDIENTE: agregar link de Google Maps embed en content.ts]
                </p>
              </div>
            )}
          </AnimateIn>
        </div>

        <div className="mt-16 pt-6 border-t border-[#F2F0EB]/10 text-[#F2F0EB]/30 text-xs text-center">
          © {new Date().getFullYear()} Recoleta Jiu-Jitsu. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
