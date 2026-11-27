import AnimateIn from "@/components/ui/AnimateIn";
import { horarios } from "@/data/content";

type Tabla = {
  titulo: string;
  filas: { dia: string; hora: string; clase: string }[];
};

function TablaHorario({ tabla, delay }: { tabla: Tabla; delay: number }) {
  return (
    <AnimateIn delay={delay}>
      <div>
        <h3
          className="font-heading text-[#1A1A1A] uppercase mb-4"
          style={{ fontSize: "clamp(1rem, 3vw, 1.25rem)", letterSpacing: "0.02em" }}
        >
          {tabla.titulo}
        </h3>

        {/* Mobile: tarjetas */}
        <div className="sm:hidden space-y-2">
          {tabla.filas.map((fila, i) => (
            <div key={i} className="bg-[#F6F5F1] border border-[#D8D6D1] p-4 transition-transform duration-150 active:scale-[0.98]">
              <p className="font-bold text-[#1A1A1A] text-sm">{fila.dia}</p>
              <p className="text-[#1A1A1A]/65 text-sm mt-1">{fila.hora} · {fila.clase}</p>
            </div>
          ))}
        </div>

        {/* Tablet+: tabla */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-[#1A1A1A]/20">
                <th className="text-left py-2 pr-4 font-bold uppercase tracking-wide text-[#1A1A1A]/60 text-xs">Dia</th>
                <th className="text-left py-2 pr-4 font-bold uppercase tracking-wide text-[#1A1A1A]/60 text-xs">Hora</th>
                <th className="text-left py-2 font-bold uppercase tracking-wide text-[#1A1A1A]/60 text-xs">Clase</th>
              </tr>
            </thead>
            <tbody>
              {tabla.filas.map((fila, i) => (
                <tr key={i} className="border-b border-[#1A1A1A]/10">
                  <td className="py-3 pr-4 text-[#1A1A1A]">{fila.dia}</td>
                  <td className="py-3 pr-4 font-bold text-[#1A1A1A]">{fila.hora}</td>
                  <td className="py-3 text-[#1A1A1A]/65">{fila.clase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AnimateIn>
  );
}

export default function Horarios() {
  const tablas = [horarios.adultos, horarios.mujeres, horarios.ninos, horarios.kickboxing];

  return (
    <>
      <section id="horarios" className="py-20 px-4 bg-[#ECEAE5]">
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <h2
              className="font-heading text-[#1A1A1A] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              Horarios
            </h2>
            <div className="w-12 h-0.5 bg-[#1A1A1A]/30 mb-12" aria-hidden="true" />
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            {tablas.map((tabla, i) => (
              <TablaHorario key={i} tabla={tabla} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
