import Image from "next/image";
import { siteConfig } from "@/data/content";

export default function Hero() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappTexto)}`;

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Foto hero */}
      <Image
        src="/images/hero/hero.jpg"
        alt="Clase de Jiu-Jitsu en Recoleta Jiu-Jitsu"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

      {/* Contenido */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-black text-white uppercase tracking-tight leading-none mb-4">
          Jiu-Jitsu
          <br />
          <span className="text-white/90">de barrio</span>
        </h1>
        <p className="text-white/80 text-lg sm:text-xl mb-8 max-w-md mx-auto">
          Academia de Jiu-Jitsu en Recoleta, Santiago de Chile.
          <br />
          Clases para todos los niveles.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-8 bg-white text-black font-bold uppercase tracking-wide text-sm rounded-none hover:bg-white/90 transition-colors duration-200 w-full sm:w-auto"
          >
            Agenda tu clase gratis
          </a>
          <a
            href="#horarios"
            className="inline-flex items-center justify-center min-h-[48px] px-8 border-2 border-white text-white font-bold uppercase tracking-wide text-sm hover:bg-white/10 transition-colors duration-200 w-full sm:w-auto"
          >
            Ver horarios
          </a>
        </div>
      </div>

      {/* Flecha hacia abajo */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
