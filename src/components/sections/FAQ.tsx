"use client";

import { useState } from "react";
import AnimateIn from "@/components/ui/AnimateIn";
import { faq } from "@/data/content";

function FAQItem({ pregunta, respuesta, index }: { pregunta: string; respuesta: string; index: number }) {
  const [abierto, setAbierto] = useState(false);
  const id = `faq-${index}`;

  return (
    <div className="border-b border-[#1A1A1A]/10">
      <button
        onClick={() => setAbierto(!abierto)}
        className="w-full text-left py-4 px-2 flex justify-between items-center gap-4 min-h-[56px]"
        aria-expanded={abierto}
        aria-controls={id}
      >
        <span className="font-semibold text-[#1A1A1A] text-base leading-snug">{pregunta}</span>
        <span
          className={`text-[#1A1A1A]/40 shrink-0 transition-transform duration-200 ${abierto ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        id={id}
        className={`overflow-hidden transition-all duration-300 ${abierto ? "max-h-96 pb-5" : "max-h-0"}`}
      >
        <p className="text-[#1A1A1A]/65 text-base leading-relaxed px-2">{respuesta}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <>
      <section id="faq" className="py-20 px-4 bg-[#ECEAE5]">
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <h2
              className="font-heading text-[#1A1A1A] uppercase mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              Preguntas frecuentes
            </h2>
            <div className="w-12 h-0.5 bg-[#1A1A1A]/30 mb-12" aria-hidden="true" />
          </AnimateIn>

          <AnimateIn delay={80}>
            <div>
              {faq.map((item, i) => (
                <FAQItem key={i} pregunta={item.pregunta} respuesta={item.respuesta} index={i} />
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#ECEAE5] to-[#111111]" aria-hidden="true" />
    </>
  );
}
