"use client";

import { useState, useEffect, useRef } from "react";
import { nav, siteConfig } from "@/data/content";

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = nav.map((n) => n.href.replace("#", "")).filter(Boolean);
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return active;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 100) setHidden(y > lastScrollY.current);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const navDesktop = nav.filter((i) => i.href !== "#clase-gratis");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#111111]/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={closeMenu}
            className="font-heading text-lg text-[#F2F0EB] uppercase tracking-wider min-h-[44px] flex items-center whitespace-nowrap shrink-0"
          >
            {siteConfig.nombre}
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex gap-0 items-center" aria-label="Navegacion principal">
            {navDesktop.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-xs px-3 min-h-[44px] flex items-center uppercase tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    isActive ? "text-[#F2F0EB]" : "text-[#F2F0EB]/60 hover:text-[#F2F0EB]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#clase-gratis"
              className="ml-3 text-xs font-bold uppercase tracking-wider px-4 min-h-[44px] flex items-center border border-[#F2F0EB]/30 text-[#F2F0EB] hover:bg-[#F2F0EB]/10 transition-colors whitespace-nowrap"
            >
              Clase gratis
            </a>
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
        <nav className="flex flex-col px-4 pt-4 overflow-y-auto" aria-label="Navegacion movil">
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
