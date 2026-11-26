import { siteConfig } from "@/data/content";

export default function Contacto() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappTexto)}`;
  const instagramHref = `https://instagram.com/${siteConfig.instagram}`;

  return (
    <footer id="contacto" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          Contacto
        </h2>
        <div className="w-16 h-1 bg-white mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <address className="not-italic space-y-6">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
                  Direccion
                </p>
                <p className="text-white">{siteConfig.direccion}</p>
              </div>

              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-2">
                  Contacto
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-white/70 transition-colors duration-200"
                  >
                    <span aria-hidden="true">📱</span>
                    WhatsApp
                  </a>
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-white/70 transition-colors duration-200"
                  >
                    <span aria-hidden="true">📷</span>
                    @{siteConfig.instagram}
                  </a>
                </div>
              </div>
            </address>
          </div>

          {/* Mapa placeholder */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-2">
              Ubicacion
            </p>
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
              <div className="w-full h-64 bg-white/5 flex items-center justify-center">
                <p className="text-white/30 text-sm text-center px-4">
                  [PENDIENTE: agregar link de Google Maps embed en content.ts]
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 text-white/30 text-xs text-center">
          © {new Date().getFullYear()} Recoleta Jiu-Jitsu. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
