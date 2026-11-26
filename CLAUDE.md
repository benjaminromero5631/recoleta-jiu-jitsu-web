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

## Paleta de colores (variables en globals.css — cambiar en un solo lugar)
- Fondo oscuro: carbon #111111
- Superficie oscura (tarjetas): #1A1A1A
- Texto sobre oscuro: hueso #F2F0EB
- Texto secundario sobre oscuro: #F2F0EB/65
- Secciones claras (Horarios, Planes, Disciplinas, FAQ): gris calido #ECEAE5
- Tarjetas sobre claro: #F6F5F1 con borde fino #D8D6D1
- Texto sobre claro: #1A1A1A
- Boton principal: bg-[#F2F0EB] text-[#111111]
- Boton secundario: border border-[#F2F0EB]/40 text-[#F2F0EB]
- PROHIBIDO: bg-black, bg-white, text-black, text-white como fondos/textos principales
- WhatsApp verde (#25D366) solo en boton flotante
- Transiciones suaves entre secciones con degradados de 32px

## Reglas mobile (prioridad maxima)
- Titulos: font-size con clamp(), letter-spacing 0.02em, line-height 1.1
- Parrafos: minimo 16px, max ~65 caracteres por linea, interlineado comodo
- Botones y links: minimo 44x44px (botones principales: 52px alto)
- Horarios: tarjetas en mobile (<640px), tabla en tablet+
- Menu hamburguesa: pantalla completa con scroll lock (overflow hidden en body)
- Boton WhatsApp: 52px, safe-area iPhone, se oculta al ver #contacto
- Sin scroll horizontal en 320, 360, 390, 412px
- prefers-reduced-motion respetado
- Iconos: lucide-react (SVG, gratis), no emojis
- Imagenes disciplinas: una imagen por tarjeta

## Decisiones de diseno
- Mobile-first; sin scroll horizontal
- Hero: foto grande + "Jiu-Jitsu de barrio" + 2 botones (WhatsApp y Ver horarios)
- Boton flotante WhatsApp solo en mobile, se oculta en #contacto
- Menu hamburguesa en mobile: pantalla completa
- Animaciones suaves (transition), prefers-reduced-motion respetado
- Tipografias: Anton (titulos) + Inter (cuerpo)
- Imagenes de referencia: Unsplash (licencia libre), en public/images/CREDITOS.md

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
