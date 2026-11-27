// FUENTE UNICA DE VERDAD — editar aqui para actualizar textos, horarios, precios y links.
// Los campos marcados con PENDIENTE deben ser completados por el usuario.

export const siteConfig = {
  nombre: "Recoleta Jiu-Jitsu",
  lema: "Jiu-Jitsu de barrio",
  whatsapp: "56912345678", // PENDIENTE: numero real sin + ni espacios
  whatsappTexto: "Hola, quiero agendar mi clase de prueba gratis",
  instagram: "recoleta.jiujitsu", // PENDIENTE: usuario de Instagram sin @
  direccion: "PENDIENTE: calle y numero, Recoleta, Santiago",
  googleMapsUrl: "PENDIENTE: link de Google Maps",
  email: "", // opcional
};

export const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Historia", href: "#historia" },
  { label: "Disciplinas", href: "#disciplinas" },
  { label: "Profesores", href: "#profesores" },
  { label: "Atletas", href: "#atletas" },
  { label: "Horarios", href: "#horarios" },
  { label: "Planes", href: "#planes" },
  { label: "Clase gratis", href: "#clase-gratis" },
  { label: "Galeria", href: "#galeria" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const historia = {
  titulo: "Nuestra historia",
  texto: `PENDIENTE: texto sobre como nacio Recoleta Jiu-Jitsu, la vision del Mestre Matias Hernandez y lo que representa la academia para el barrio.`,
};

export const disciplinas = [
  {
    id: "jjt-todos",
    nombre: "Jiu-Jitsu para todos",
    descripcion:
      "Desde principiantes hasta competidores avanzados. Aprende las tecnicas fundamentales del Brazilian Jiu-Jitsu en un ambiente respetuoso y de camaraderia.",
    // REFERENCIA: imagen temporal — reemplazar con foto real
    imagen: "/images/disciplinas/jjt-todos.jpg",
  },
  {
    id: "jjt-femenino",
    nombre: "Jiu-Jitsu femenino",
    descripcion:
      "Clases pensadas para mujeres: tecnica, autodefensa y comunidad. Espacio seguro y de empoderamiento.",
    // REFERENCIA: imagen temporal — reemplazar con foto real
    imagen: "/images/disciplinas/jjt-femenino.jpg",
  },
  {
    id: "jjt-ninos",
    nombre: "Jiu-Jitsu para ninos",
    descripcion: `Clases para ninos. PENDIENTE: rango de edades. Valores, disciplina y tecnica desde chicos.`,
    // REFERENCIA: imagen temporal — reemplazar con foto real
    imagen: "/images/disciplinas/jjt-ninos.jpg",
  },
  {
    id: "kickboxing",
    nombre: "Kickboxing",
    descripcion:
      "Kickboxing con profesor propio y horario independiente. Cardio, coordinacion y tecnica de golpes.",
    // REFERENCIA: imagen temporal — reemplazar con foto real
    imagen: "/images/disciplinas/kickboxing.jpg",
  },
];

export const profesores = [
  {
    id: "matias-hernandez",
    nombre: "Mestre Matias Hernandez",
    grado: "PENDIENTE: grado (ej. Cinta negra 2do grado)",
    rol: "Jefe de academia",
    bio: "PENDIENTE: breve biografia del Mestre Matias Hernandez.",
    foto: "/images/profesores/matias-hernandez.jpg",
    // REFERENCIA: imagen de ambiente temporal — reemplazar con foto real
    imagenAmbiente: "/images/profesores-ambiente/ambiente-1.jpg",
    destacado: true,
  },
  {
    id: "profesor-2",
    nombre: "PENDIENTE: nombre",
    grado: "PENDIENTE: grado",
    rol: "Instructor",
    bio: "",
    foto: "/images/profesores/placeholder.jpg",
    imagenAmbiente: "/images/profesores-ambiente/ambiente-2.jpg",
    destacado: false,
  },
  {
    id: "profesor-3",
    nombre: "PENDIENTE: nombre",
    grado: "PENDIENTE: grado",
    rol: "Instructor",
    bio: "",
    foto: "/images/profesores/placeholder.jpg",
    imagenAmbiente: "/images/profesores-ambiente/ambiente-3.jpg",
    destacado: false,
  },
  {
    id: "profesor-4",
    nombre: "PENDIENTE: nombre",
    grado: "PENDIENTE: grado",
    rol: "Instructor",
    bio: "",
    foto: "/images/profesores/placeholder.jpg",
    imagenAmbiente: "/images/profesores-ambiente/ambiente-1.jpg",
    destacado: false,
  },
  {
    id: "profesor-5",
    nombre: "PENDIENTE: nombre",
    grado: "PENDIENTE: grado",
    rol: "Instructor",
    bio: "",
    foto: "/images/profesores/placeholder.jpg",
    imagenAmbiente: "/images/profesores-ambiente/ambiente-2.jpg",
    destacado: false,
  },
  {
    id: "profesor-6",
    nombre: "PENDIENTE: nombre",
    grado: "PENDIENTE: grado",
    rol: "Instructor Kickboxing",
    bio: "",
    foto: "/images/profesores/placeholder.jpg",
    imagenAmbiente: "/images/profesores-ambiente/ambiente-3.jpg",
    destacado: false,
  },
];

export const atletas = {
  titulo: "Atletas y logros",
  descripcion: "PENDIENTE: texto sobre los competidores de la academia y sus logros.",
  lista: [] as { nombre: string; logro: string; foto?: string }[],
};

// HORARIOS — separados por publico
export const horarios = {
  adultos: {
    titulo: "Jiu-Jitsu adultos",
    filas: [
      // PENDIENTE: llenar con dias y horarios reales
      // { dia: "Lunes / Miercoles / Viernes", hora: "19:00 - 20:30", clase: "Jiu-Jitsu" },
      { dia: "PENDIENTE", hora: "PENDIENTE", clase: "Jiu-Jitsu" },
    ],
  },
  mujeres: {
    titulo: "Jiu-Jitsu femenino",
    filas: [
      { dia: "PENDIENTE", hora: "PENDIENTE", clase: "Jiu-Jitsu femenino" },
    ],
  },
  ninos: {
    titulo: "Jiu-Jitsu ninos",
    filas: [
      { dia: "PENDIENTE", hora: "PENDIENTE", clase: "Jiu-Jitsu ninos" },
    ],
  },
  kickboxing: {
    titulo: "Kickboxing",
    filas: [
      { dia: "PENDIENTE", hora: "PENDIENTE", clase: "Kickboxing" },
    ],
  },
};

export const planes = [
  {
    id: "basico",
    nombre: "PENDIENTE: nombre del plan",
    precio: "PENDIENTE",
    periodo: "mes",
    descripcion: "PENDIENTE: descripcion del plan",
    incluye: ["PENDIENTE: beneficio 1", "PENDIENTE: beneficio 2"],
    destacado: false,
  },
  {
    id: "intermedio",
    nombre: "PENDIENTE: nombre del plan",
    precio: "PENDIENTE",
    periodo: "mes",
    descripcion: "PENDIENTE: descripcion del plan",
    incluye: ["PENDIENTE: beneficio 1", "PENDIENTE: beneficio 2"],
    destacado: true,
  },
  {
    id: "completo",
    nombre: "PENDIENTE: nombre del plan",
    precio: "PENDIENTE",
    periodo: "mes",
    descripcion: "PENDIENTE: descripcion del plan",
    incluye: ["PENDIENTE: beneficio 1", "PENDIENTE: beneficio 2"],
    destacado: false,
  },
];

export const clasePrueba = {
  titulo: "Clase de prueba GRATIS",
  descripcion:
    "Tu primera clase es completamente gratis. Solo necesitas venir con ganas de aprender.",
  requisitosRopa: [
    "Shorts sin cierres metalicos (ideal sin bolsillos)",
    "PENDIENTE: otros requisitos de ropa",
  ],
  comoReservar:
    "Reserva tu clase de prueba por WhatsApp con el profesor o por Instagram. No hay formularios ni tramites.",
  nota: "PENDIENTE: informacion adicional sobre la clase de prueba.",
};

export const faq = [
  {
    pregunta: "¿Cuanto cuesta la mensualidad?",
    respuesta: "PENDIENTE: valores de los planes. Contáctanos por WhatsApp o Instagram para consultar precios actualizados.",
  },
  {
    pregunta: "¿Puedo ir sin experiencia previa?",
    respuesta:
      "Si, absolutamente. Recibimos a personas de todos los niveles, incluidos principiantes sin ninguna experiencia en artes marciales.",
  },
  {
    pregunta: "¿Hay clase de prueba gratis?",
    respuesta:
      "Si, tu primera clase es completamente gratis. Reserva por WhatsApp o Instagram.",
  },
  {
    pregunta: "¿Que ropa debo llevar?",
    respuesta:
      "Shorts sin cierres metalicos (idealmente sin bolsillos). PENDIENTE: otros requisitos de ropa.",
  },
  {
    pregunta: "¿Hay clases para ninos?",
    respuesta:
      "Si. PENDIENTE: agregar rango de edades y horarios para ninos.",
  },
  {
    pregunta: "¿Hay clases para mujeres?",
    respuesta:
      "Si. Tenemos clases de Jiu-Jitsu femenino con horario propio.",
  },
  {
    pregunta: "¿Donde estan ubicados?",
    respuesta: `PENDIENTE: agregar direccion exacta en Recoleta, Santiago.`,
  },
  {
    pregunta: "¿Tambien hay Kickboxing?",
    respuesta:
      "Si. El Kickboxing tiene horario y profesor propios. PENDIENTE: agregar horario de Kickboxing.",
  },
];

export const galeria = {
  titulo: "Galeria",
  // REFERENCIA: imagenes temporales de Unsplash — reemplazar con fotos reales de la academia
  fotos: [
    { src: "/images/galeria/foto-1.jpg", alt: "Entrenamiento de Jiu-Jitsu en Recoleta" },
    { src: "/images/galeria/foto-2.jpg", alt: "Clase de Jiu-Jitsu" },
    { src: "/images/galeria/foto-3.jpg", alt: "Tecnica de Jiu-Jitsu" },
    { src: "/images/galeria/foto-4.jpg", alt: "Entrenamiento en el tatami" },
    { src: "/images/galeria/foto-5.jpg", alt: "Sesion de entrenamiento" },
    { src: "/images/galeria/foto-6.jpg", alt: "Detalles del dojo" },
    { src: "/images/galeria/foto-7.jpg", alt: "Guantes de kickboxing" },
  ] as { src: string; alt: string }[],
};

export const jsonLd = {
  nombre: "Recoleta Jiu-Jitsu",
  descripcion:
    "Academia de Jiu-Jitsu en Recoleta, Santiago de Chile. Clases para adultos, mujeres, ninos y competidores. Kickboxing.",
  url: "https://recoletajiujitsu.cl",
  telefono: "PENDIENTE",
  direccion: {
    calle: "PENDIENTE",
    ciudad: "Recoleta",
    region: "Region Metropolitana",
    pais: "CL",
    codigoPostal: "PENDIENTE",
  },
  areaServida: [
    "Recoleta",
    "Independencia",
    "Conchali",
    "Huechuraba",
    "Santiago",
    "Providencia",
    "Renca",
    "Quilicura",
  ],
  horarioAtencion: "PENDIENTE",
  priceRange: "PENDIENTE",
};
