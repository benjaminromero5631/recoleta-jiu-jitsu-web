import Image from "next/image";
import { Shield, Users, Star, Zap } from "lucide-react";
import { disciplinas } from "@/data/content";

const iconos: Record<string, React.ReactNode> = {
  "jjt-todos": <Shield className="w-6 h-6 text-[#1A1A1A]" aria-hidden="true" />,
  "jjt-femenino": <Users className="w-6 h-6 text-[#1A1A1A]" aria-hidden="true" />,
  "jjt-ninos": <Star className="w-6 h-6 text-[#1A1A1A]" aria-hidden="true" />,
  "kickboxing": <Zap className="w-6 h-6 text-[#1A1A1A]" aria-hidden="true" />,
};

export default function Disciplinas() {
  return (
    <section id="disciplinas" className="py-20 px-4 bg-[#ECEAE5]">
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-heading text-[#1A1A1A] uppercase mb-4"
          style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
        >
          Disciplinas
        </h2>
        <div className="w-12 h-0.5 bg-[#1A1A1A]/30 mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {disciplinas.map((d) => (
            <div
              key={d.id}
              className="bg-[#F6F5F1] border border-[#D8D6D1] overflow-hidden hover:border-[#1A1A1A]/30 transition-colors duration-200"
            >
              {/* REFERENCIA: imagen temporal de Unsplash */}
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={d.imagen}
                  alt={`Clase de ${d.nombre} en Recoleta Jiu-Jitsu`}
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="mb-3">{iconos[d.id]}</div>
                <h3
                  className="font-heading text-[#1A1A1A] uppercase mb-2"
                  style={{ fontSize: "clamp(1.1rem, 3vw, 1.4rem)", letterSpacing: "0.02em" }}
                >
                  {d.nombre}
                </h3>
                <p className="text-[#1A1A1A]/65 text-base leading-relaxed">{d.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transicion disciplinas → profesores */}
      <div className="h-8 mt-12 bg-gradient-to-b from-[#ECEAE5] to-[#111111]" aria-hidden="true" />
    </section>
  );
}
