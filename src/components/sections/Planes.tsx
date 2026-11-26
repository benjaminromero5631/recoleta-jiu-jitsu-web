import { planes, siteConfig } from "@/data/content";

export default function Planes() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hola, quiero consultar sobre los planes y precios")}`;

  return (
    <>
      <section id="planes" className="py-20 px-4 bg-[#ECEAE5]">
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-heading text-[#1A1A1A] uppercase mb-4"
            style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
          >
            Planes y precios
          </h2>
          <div className="w-12 h-0.5 bg-[#1A1A1A]/30 mb-12" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {planes.map((plan) => (
              <div
                key={plan.id}
                className={`p-8 border ${
                  plan.destacado
                    ? "bg-[#1A1A1A] border-[#1A1A1A]"
                    : "bg-[#F6F5F1] border-[#D8D6D1]"
                }`}
              >
                {plan.destacado && (
                  <span
                    className={`text-xs uppercase tracking-widest font-bold mb-4 block ${
                      plan.destacado ? "text-[#F2F0EB]/40" : "text-[#1A1A1A]/40"
                    }`}
                  >
                    Mas popular
                  </span>
                )}
                <h3
                  className={`font-heading uppercase mb-2 ${
                    plan.destacado ? "text-[#F2F0EB]" : "text-[#1A1A1A]"
                  }`}
                  style={{ fontSize: "clamp(1.1rem, 3vw, 1.5rem)", letterSpacing: "0.02em" }}
                >
                  {plan.nombre}
                </h3>
                <div
                  className={`text-3xl font-black mb-6 ${
                    plan.destacado ? "text-[#F2F0EB]" : "text-[#1A1A1A]"
                  }`}
                >
                  {plan.precio}
                  <span
                    className={`text-sm font-normal ml-1 ${
                      plan.destacado ? "text-[#F2F0EB]/50" : "text-[#1A1A1A]/50"
                    }`}
                  >
                    /{plan.periodo}
                  </span>
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.incluye.map((item, i) => (
                    <li
                      key={i}
                      className={`text-sm flex gap-2 ${
                        plan.destacado ? "text-[#F2F0EB]/65" : "text-[#1A1A1A]/65"
                      }`}
                    >
                      <span aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center min-h-[52px] w-full text-sm font-bold uppercase tracking-wide transition-colors duration-200 ${
                    plan.destacado
                      ? "bg-[#F2F0EB] text-[#111111] hover:bg-[#F2F0EB]/90"
                      : "bg-[#1A1A1A] text-[#F2F0EB] hover:bg-[#1A1A1A]/80"
                  }`}
                >
                  Consultar
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transicion planes → clase gratis */}
      <div className="h-8 bg-gradient-to-b from-[#ECEAE5] to-[#111111]" aria-hidden="true" />
    </>
  );
}
