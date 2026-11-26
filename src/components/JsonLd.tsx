import { jsonLd, faq, siteConfig } from "@/data/content";

export default function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["SportsActivityLocation", "LocalBusiness"],
    name: jsonLd.nombre,
    description: jsonLd.descripcion,
    url: jsonLd.url,
    telephone: jsonLd.telefono,
    address: {
      "@type": "PostalAddress",
      streetAddress: jsonLd.direccion.calle,
      addressLocality: jsonLd.direccion.ciudad,
      addressRegion: jsonLd.direccion.region,
      postalCode: jsonLd.direccion.codigoPostal,
      addressCountry: jsonLd.direccion.pais,
    },
    areaServed: jsonLd.areaServida.map((comuna) => ({
      "@type": "City",
      name: comuna,
    })),
    sameAs: [
      `https://instagram.com/${siteConfig.instagram}`,
    ],
    priceRange: jsonLd.priceRange,
    openingHours: jsonLd.horarioAtencion,
    sport: ["Brazilian Jiu-Jitsu", "Kickboxing"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.respuesta,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
