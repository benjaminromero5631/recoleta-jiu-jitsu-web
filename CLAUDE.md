# CLAUDE.md — Recoleta Jiu-Jitsu Web

## Descripcion del proyecto
Web informativa (sin e-commerce) de la academia Recoleta Jiu-Jitsu, Santiago de Chile. Una sola pagina con navegacion por anclas. Lema: "Jiu-Jitsu de barrio".

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- next/font para tipografias (Anton para titulos, Inter para cuerpo)
- next/image para todas las imagenes
- Sin APIs de pago, sin servicios externos de pago

## Estructura de carpetas
```
src/
  app/           # layout, page, globals.css, metadata
  components/
    sections/    # una seccion = un componente
    ui/          # componentes reutilizables (Header, WhatsAppButton, etc)
  data/
    content.ts   # UNICA fuente de verdad para textos, horarios, precios, links
public/
  brand/         # logo (lo pone el usuario)
  images/
    hero/
    profesores/
    galeria/
    atletas/
```

## Decisiones de diseno
- Fondo negro como base; secciones Horarios y Planes en blanco
- Variables de color en tailwind.config.ts (facilmente cambiables)
- Mobile-first; botones minimo 44px; sin scroll horizontal
- Hero: foto grande + "Jiu-Jitsu de barrio" + 2 botones (WhatsApp y Ver horarios)
- Boton flotante WhatsApp siempre visible en mobile
- Menu hamburguesa en mobile
- Animaciones suaves (transition, no motion pesado)
- Tipografias: Anton (titulos) + Inter (cuerpo)

## Decisiones SEO
- Idioma: es-CL
- JSON-LD: SportsActivityLocation/LocalBusiness + FAQPage
- sitemap.xml, robots.txt (permite bots IA), /llms.txt
- Comunas objetivo: Recoleta, Independencia, Conchali, Huechuraba, Santiago Centro, Providencia, Renca, Quilicura

## Reglas de trabajo
- Responder en espanol neutro (tu), corto y simple.
- NUNCA pedir capturas de pantalla. Verificar con build, lint, tests y Lighthouse por linea de comandos.
- No usar nada de pago: ni APIs, ni llaves, ni servicios extra.
- No agregar secciones ni cambios que el usuario no confirmo. Si falta info, usar placeholder y avisar.
- Hacer por cuenta propia todo lo posible (GitHub, Vercel, comandos). Dejar al usuario solo lo que no se puede automatizar.
- Cuando cambie una decision importante, actualizar este archivo.
- Todo el contenido editable vive en src/data/content.ts.
- Los PENDIENTE se marcan claramente en content.ts y en comentarios.

## Repo y deploy
- GitHub: recoleta-jiu-jitsu-web (cuenta benjaminromero5631)
- Vercel: deploy de preview primero; dominio nic.cl se conecta despues
- Para conectar el dominio, el usuario debe agregar en nic.cl los registros DNS que indique Vercel
