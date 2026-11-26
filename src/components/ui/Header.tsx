"use client";

import { useState, useEffect } from "react";
import { nav, siteConfig } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#111111]/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a
            href="#inicio"
            onClick={closeMenu}
            className="font-heading text-lg text-[#F2F0EB] uppercase tracking-wider min-h-[44px] flex items-center"
          >
            {siteConfig.nombre}
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex gap-6" aria-label="Navegacion principal">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#F2F0EB]/70 hover:text-[#F2F0EB] transition-colors duration-200 uppercase tracking-wide min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-1.5 p-2 min-h-[44px] min-w-[44px] items-center justify-center z-50 relative"
            aria-label={open ? "Cerrar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            <span className={`block w-6 h-0.5 bg-[#F2F0EB] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#F2F0EB] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#F2F0EB] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu — pantalla completa */}
      <div
        className={`fixed inset-0 bg-[#111111] z-40 flex flex-col pt-16 transition-all duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col px-4 pt-4" aria-label="Navegacion movil">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="font-heading text-2xl text-[#F2F0EB] uppercase py-4 px-2 min-h-[56px] flex items-center border-b border-[#F2F0EB]/10 tracking-wide hover:text-[#F2F0EB]/70 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
