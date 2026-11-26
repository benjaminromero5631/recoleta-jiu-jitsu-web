import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Recoleta Jiu-Jitsu | Jiu-Jitsu de barrio en Santiago",
  description:
    "Academia de Jiu-Jitsu en Recoleta, Santiago de Chile. Clases para adultos, mujeres, ninos y competidores. Kickboxing. Clase de prueba gratis. Jiu-Jitsu de barrio.",
  metadataBase: new URL("https://recoletajiujitsu.cl"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "jiu-jitsu en Recoleta",
    "clases de jiu-jitsu Santiago norte",
    "kickboxing en Recoleta",
    "jiu-jitsu para ninos",
    "jiu-jitsu femenino",
    "academia jiu-jitsu Santiago",
    "jiu-jitsu Independencia",
    "jiu-jitsu Conchali",
    "arte marcial Recoleta",
    "BJJ Santiago",
  ],
  openGraph: {
    title: "Recoleta Jiu-Jitsu | Jiu-Jitsu de barrio",
    description:
      "Academia de Jiu-Jitsu en Recoleta, Santiago de Chile. Clases para todos los niveles. Clase de prueba gratis.",
    url: "https://recoletajiujitsu.cl",
    siteName: "Recoleta Jiu-Jitsu",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Recoleta Jiu-Jitsu — Jiu-Jitsu de barrio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recoleta Jiu-Jitsu | Jiu-Jitsu de barrio",
    description:
      "Academia de Jiu-Jitsu en Recoleta, Santiago de Chile. Clase de prueba gratis.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-CL" className={`${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
