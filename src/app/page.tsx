import Header from "@/components/ui/Header";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ReadingProgress from "@/components/ui/ReadingProgress";
import Hero from "@/components/sections/Hero";
import Historia from "@/components/sections/Historia";
import Disciplinas from "@/components/sections/Disciplinas";
import Profesores from "@/components/sections/Profesores";
import Atletas from "@/components/sections/Atletas";
import Horarios from "@/components/sections/Horarios";
import Planes from "@/components/sections/Planes";
import ClasePrueba from "@/components/sections/ClasePrueba";
import Galeria from "@/components/sections/Galeria";
import FAQ from "@/components/sections/FAQ";
import Contacto from "@/components/sections/Contacto";
import JsonLd from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <ReadingProgress />
      <Header />
      <main>
        <Hero />
        <Historia />
        <Disciplinas />
        <Profesores />
        <Atletas />
        <Horarios />
        <Planes />
        <ClasePrueba />
        <Galeria />
        <FAQ />
        <Contacto />
      </main>
      <WhatsAppButton />
    </>
  );
}
