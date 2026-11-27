"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/data/content";

export default function Hero() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappTexto)}`;
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    let raf: number;

    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (!isMobile && imgRef.current) {
          imgRef.current.style.transform = `translateY(${y * 0.3}px)`;
        }
        if (contentRef.current) {
          contentRef.current.style.opacity = String(Math.max(0, 1 - y / 400));
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Foto hero — REFERENCIA: imagen temporal de Unsplash */}
      <div
        ref={imgRef}
        className="absolute inset-0"
        style={{ willChange: "transform" }}
      >
        <Image
          src="/images/hero/hero.jpg"
          alt="Entrenamiento de Jiu-Jitsu en Recoleta"
          fill
          priority
          className="object-cover img-reference"
          sizes="100vw"
        />
      </div>

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/40 to-[#111111]/20"
        aria-hidden="true"
      />

      {/* Contenido */}
      <div ref={contentRef} className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1
          className="font-heading text-[#F2F0EB] uppercase"
          style={{ fontSize: "clamp(2.5rem, 10vw, 6rem)", lineHeight: 1.05, letterSpacing: "0.02em" }}
        >
          Jiu-Jitsu
          <br />
          de barrio
        </h1>
        <p className="text-[#F2F0EB]/65 text-base sm:text-lg mb-8 max-w-md mx-auto mt-4 leading-relaxed">
          Academia de Jiu-Jitsu en Recoleta, Santiago de Chile.
          <br />
          Clases para todos los niveles.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[52px] px-6 bg-[#F2F0EB] text-[#111111] font-bold uppercase tracking-wide text-sm hover:bg-[#F2F0EB]/90 transition-colors duration-200 w-full sm:w-auto"
          >
            Agenda tu clase gratis
          </a>
          <a
            href="#horarios"
            className="inline-flex items-center justify-center min-h-[52px] px-6 border border-[#F2F0EB]/50 text-[#F2F0EB] font-bold uppercase tracking-wide text-sm hover:bg-[#F2F0EB]/10 transition-colors duration-200 w-full sm:w-auto"
          >
            Ver horarios
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-[#F2F0EB]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
