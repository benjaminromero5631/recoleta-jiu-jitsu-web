import { planes, siteConfig } from "@/data/content";

export default function Planes() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hola, quiero consultar sobre los planes y precios")}`;

  return (
    <section id="planes" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-black uppercase tracking-tight mb-4">
          Planes y precios
        </h2>
        <div className="w-16 h-1 bg-black mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {planes.map((plan) => (
            <div
              key={plan.id}
              className={`p-8 border-2 ${
                plan.destacado
                  ? "border-black bg-black text-white"
                  : "border-black/20 bg-white text-black"
              }`}
            >
              {plan.destacado && (
                <span className="text-xs uppercase tracking-widest font-bold mb-4 block opacity-60">
                  Mas popular
                </span>
              )}
              <h3 className="font-heading text-2xl font-black uppercase tracking-tight mb-2">
                {plan.nombre}
              </h3>
              <div className="text-3xl font-black mb-6">
                {plan.precio}
                <span className="text-sm font-normal opacity-60 ml-1">
                  /{plan.periodo}
                </span>
              </div>
              <ul className="space-y-2 mb-8">
                {plan.incluye.map((item, i) => (
                  <li
                    key={i}
                    className={`text-sm flex gap-2 ${
                      plan.destacado ? "text-white/80" : "text-black/70"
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
                className={`inline-flex items-center justify-center min-h-[48px] w-full text-sm font-bold uppercase tracking-wide transition-colors duration-200 ${
                  plan.destacado
                    ? "bg-white text-black hover:bg-white/90"
                    : "bg-black text-white hover:bg-black/80"
                }`}
              >
                Consultar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
