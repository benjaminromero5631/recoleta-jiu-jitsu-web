"use client";

import { useState } from "react";
import { faq } from "@/data/content";

function FAQItem({
  pregunta,
  respuesta,
  index,
}: {
  pregunta: string;
  respuesta: string;
  index: number;
}) {
  const [abierto, setAbierto] = useState(false);
  const id = `faq-${index}`;

  return (
    <div className="border-b border-black/10">
      <button
        onClick={() => setAbierto(!abierto)}
        className="w-full text-left py-5 flex justify-between items-center gap-4 min-h-[56px]"
        aria-expanded={abierto}
        aria-controls={id}
      >
        <span className="font-bold text-black">{pregunta}</span>
        <span
          className={`text-black/40 shrink-0 transition-transform duration-200 ${
            abierto ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>
      <div
        id={id}
        className={`overflow-hidden transition-all duration-300 ${
          abierto ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-black/70 leading-relaxed">{respuesta}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-black text-black uppercase tracking-tight mb-4">
          Preguntas frecuentes
        </h2>
        <div className="w-16 h-1 bg-black mb-12" aria-hidden="true" />

        <div>
          {faq.map((item, i) => (
            <FAQItem
              key={i}
              pregunta={item.pregunta}
              respuesta={item.respuesta}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
