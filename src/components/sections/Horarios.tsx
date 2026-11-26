import { horarios } from "@/data/content";

type Tabla = {
  titulo: string;
  filas: { dia: string; hora: string; clase: string }[];
};

function TablaHorario({ tabla }: { tabla: Tabla }) {
  return (
    <div>
      <h3 className="font-heading text-xl font-black text-black uppercase tracking-tight mb-4">
        {tabla.titulo}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-black">
              <th className="text-left py-2 pr-4 font-bold uppercase tracking-wide text-black/70">
                Dia
              </th>
              <th className="text-left py-2 pr-4 font-bold uppercase tracking-wide text-black/70">
                Hora
              </th>
              <th className="text-left py-2 font-bold uppercase tracking-wide text-black/70">
                Clase
              </th>
            </tr>
          </thead>
          <tbody>
            {tabla.filas.map((fila, i) => (
              <tr key={i} className="border-b border-black/10">
                <td className="py-3 pr-4 text-black">{fila.dia}</td>
                <td className="py-3 pr-4 font-bold text-black">{fila.hora}</td>
                <td className="py-3 text-black/70">{fila.clase}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Horarios() {
  const tablas = [
    horarios.adultos,
    horarios.mujeres,
    horarios.ninos,
    horarios.kickboxing,
  ];

  return (
    <section id="horarios" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-black uppercase tracking-tight mb-4">
          Horarios
        </h2>
        <div className="w-16 h-1 bg-black mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
          {tablas.map((tabla, i) => (
            <TablaHorario key={i} tabla={tabla} />
          ))}
        </div>
      </div>
    </section>
  );
}
