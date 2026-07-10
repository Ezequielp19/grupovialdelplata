export const company = {
  name: "Grupo Vial Del Plata S.A.",
  shortName: "Grupo Vial Del Plata",
  instagram: "grupovialdelplatasa",
  instagramUrl: "https://www.instagram.com/grupovialdelplatasa",
  whatsapp: "3412673055",
  whatsappUrl: "https://wa.me/543412673055",
  email: "Administracion@grupovialdelplatasa.com",
};

export const quienesSomos = {
  title: "Quiénes somos",
  intro:
    "Una empresa familiar con muchos años de trayectoria, que nace combinando experiencia con alto nivel de profesionalismo.",
  highlight: "GRUPO VIAL DEL PLATA",
  continuation:
    " es una empresa argentina, con trabajos efectuados a lo largo y ancho de todo el territorio nacional y países vecinos con vasta trayectoria con más de veinte años de experiencia.",
};

export const valores = {
  title: "Nuestros valores",
  text: "Calidad total en todas nuestras obras. Siempre cumpliendo con las exigencias de prestigiosos clientes de los sectores tanto público como privado, asesorando en los proyectos y finalizando en tiempo y forma los cierres de obra.",
};

/** Imagen compartida entre Quiénes somos y Nuestros valores */
export const nosotrosSharedImage = "/images/foto-02.jpeg";

export const equipo = {
  title: "Equipo altamente profesional",
  text: "Cada una de las áreas que nos conforman está compuesta por un calificado plantel profesional, respaldado por avanzados sistemas operativos de gestión y control.",
  images: [
    "/images/foto-03.jpeg",
    "/images/foto-04.jpeg",
    "/images/foto-05.jpeg",
  ],
};

export const calidad = {
  title: "Calidad",
  text: "Por ella nos destacamos. Nos encontramos en constante búsqueda e investigación de nuevas tecnologías y materiales. Protegemos la ECOLOGIA en todo momento buscando materiales amigables minimizando el riesgo de contaminación del planeta, calidad y accesibilidad.",
  images: ["/images/foto-07.jpeg"],
};

export const seguridad = {
  title: "Seguridad",
  text: "Trabajamos bajo estrictas normas de higiene y seguridad, con el objetivo de evitar riesgos, privilegiando el trabajo seguro de todo nuestro personal.",
  images: ["/images/foto-22.jpeg"],
};

export type GalleryItem = {
  src: string;
  caption: string;
};

const aeropuerto = "Aeropuerto Internacional de Valle del Conlara - San Luis";

export const servicios = [
  {
    id: "senalizacion-horizontal",
    title: "Señalización Horizontal",
    description:
      "Demarcación vial de alta calidad para rutas, calles, estacionamientos, aeropuertos e industrias, utilizando materiales de máxima durabilidad y cumpliendo con las normativas vigentes.",
    gallery: [
      {
        src: "/images/foto-06.jpeg",
        caption: `Líneas de ejes (${aeropuerto})`,
      },
      {
        src: "/images/foto-07.jpeg",
        caption: `Marcas umbral de pista (${aeropuerto})`,
      },
      {
        src: "/images/foto-08.jpeg",
        caption: `Borde de pista (${aeropuerto})`,
      },
      {
        src: "/images/foto-09.jpeg",
        caption: `Designador del tipo de aeronave (${aeropuerto})`,
      },
      {
        src: "/images/foto-10.jpeg",
        caption: `Marca de identificación de puesto de estacionamiento de aeronaves (${aeropuerto})`,
      },
      {
        src: "/images/foto-11.jpeg",
        caption: `Marca de punto de comprobación de brújula (${aeropuerto})`,
      },
      {
        src: "/images/foto-12.jpeg",
        caption: `Marca de identificación de la pista (${aeropuerto})`,
      },
      {
        src: "/images/foto-13.jpeg",
        caption: `Marca de resistencia del pavimento (${aeropuerto})`,
      },
      {
        src: "/images/foto-14.jpeg",
        caption: "Sendas peatonales",
      },
      {
        src: "/images/foto-15.jpeg",
        caption: "Sendas peatonales y líneas de detención",
      },
      {
        src: "/images/foto-16.jpeg",
        caption: "Ciclovía",
      },
      {
        src: "/images/foto-17.jpeg",
        caption: "Ensanche de acera y colocación de topes",
      },
      {
        src: "/images/foto-18.jpeg",
        caption: "Símbolos premark de ciclovías",
      },
      {
        src: "/images/foto-19.jpeg",
        caption: "Cebrado de calzada",
      },
      {
        src: "/images/foto-20.jpeg",
        caption: "Señalización de helipuerto",
      },
      {
        src: "/images/foto-21.jpeg",
        caption:
          "Líneas discontinuas de eje y líneas de borde de bicisendas",
      },
      {
        src: "/images/foto-22.jpeg",
        caption: "Líneas de borde continuas por pulverización en caliente",
      },
      {
        src: "/images/foto-23.jpeg",
        caption: "Bandas ópticas sonoras, líneas laterales y ejes",
      },
      {
        src: "/images/foto-24.jpeg",
        caption: "Box para estacionamientos de bicicleteros",
      },
      {
        src: "/images/foto-25.jpeg",
        caption: "Simbología de ingreso a parque industrial",
      },
      {
        src: "/images/foto-26.jpeg",
        caption: "Señalización de contorno de rotonda",
      },
      {
        src: "/images/foto-27.jpeg",
        caption: "Señalización de cruce de ferrocarril",
      },
      {
        src: "/images/foto-28.jpeg",
        caption: "Señalización de lomas de burro",
      },
      {
        src: "/images/foto-29.jpeg",
        caption: "Líneas discontinuas por pulverización en frío",
      },
      {
        src: "/images/foto-32.jpeg",
        caption:
          "Señalización de doble línea amarilla con colocación de tachas",
      },
      {
        src: "/images/foto-33.jpeg",
        caption: "Señalización de sendas peatonales en parque industrial",
      },
      {
        src: "/images/foto-34.jpeg",
        caption: "Señalización de flechas en parque industrial",
      },
    ] as GalleryItem[],
  },
  {
    id: "senalizacion-vertical",
    title: "Señalización Vertical",
    description:
      "Provisión e instalación de cartelería vial reglamentaria, preventiva e informativa, garantizando seguridad y visibilidad en todo tipo de proyectos.",
    gallery: [] as GalleryItem[],
  },
  {
    id: "sellado-fisuras",
    title: "Sellado de Fisuras",
    description:
      "Tratamiento y reparación de fisuras en pavimentos asfálticos para prolongar su vida útil, prevenir filtraciones y reducir costos de mantenimiento.",
    gallery: [
      {
        src: "/images/foto-35.jpeg",
        caption:
          "Tratamiento y reparación de fisuras en pavimentos asfálticos para prolongar su vida útil, prevenir filtraciones y reducir costos de mantenimiento.",
      },
      {
        src: "/images/foto-36.jpeg",
        caption:
          "Tratamiento y reparación de fisuras en pavimentos asfálticos para prolongar su vida útil, prevenir filtraciones y reducir costos de mantenimiento.",
      },
      {
        src: "/images/foto-37.jpeg",
        caption:
          "Tratamiento y reparación de fisuras en pavimentos asfálticos para prolongar su vida útil, prevenir filtraciones y reducir costos de mantenimiento.",
      },
    ] as GalleryItem[],
  },
  {
    id: "ingenieria-obras",
    title: "Ingeniería y Obras Viales",
    description:
      "Desarrollo integral de proyectos que incluyen estudios de factibilidad, planificación, diseño, dirección técnica, construcción, demarcación y mantenimiento de obras.",
    gallery: [] as GalleryItem[],
  },
  {
    id: "caminos-pavimentacion",
    title: "Caminos, Pavimentación y Urbanizaciones",
    description:
      "Ejecución de obras de infraestructura para caminos urbanos y rurales, pavimentación, bacheos, urbanización y proyectos destinados al desarrollo vial y urbano.",
    gallery: [
      {
        src: "/images/foto-38.jpeg",
        caption:
          "Ejecución de obras de infraestructura para caminos urbanos y rurales, pavimentación, bacheos, urbanización y proyectos destinados al desarrollo vial y urbano.",
      },
      {
        src: "/images/foto-30.jpeg",
        caption:
          "Ejecución de obras de infraestructura para caminos urbanos y rurales, pavimentación, bacheos, urbanización y proyectos destinados al desarrollo vial y urbano.",
      },
      {
        src: "/images/foto-31.jpeg",
        caption:
          "Ejecución de obras de infraestructura para caminos urbanos y rurales, pavimentación, bacheos, urbanización y proyectos destinados al desarrollo vial y urbano.",
      },
      {
        src: "/images/foto-39.jpeg",
        caption:
          "Ejecución de obras de infraestructura para caminos urbanos y rurales, pavimentación, bacheos, urbanización y proyectos destinados al desarrollo vial y urbano.",
      },
      {
        src: "/images/foto-40.jpeg",
        caption:
          "Ejecución de obras de infraestructura para caminos urbanos y rurales, pavimentación, bacheos, urbanización y proyectos destinados al desarrollo vial y urbano.",
      },
    ] as GalleryItem[],
  },
];

export const clientes = [
  "Dirección de Vialidad Nacional",
  "Dirección de Vialidad Provincial Entre Ríos",
  "Dirección de Vialidad Provincial Corrientes",
  "Gobierno de la Ciudad Autónoma de Buenos Aires",
  "Gobierno de la Ciudad de San Luis",
  "Caminos del Paraná Corredor Vial Ruta N°12",
  "Municipalidad de Timbúes, Santa Fe",
  "Municipalidad de Puerto General San Martín, Santa Fe",
  "Construmex S.A.",
  "Municipalidad de Vicente López, Buenos Aires",
  "Municipalidad de Pergamino, Buenos Aires",
  "Municipalidad de Florencio Varela, Buenos Aires",
  "Municipalidad de San Martín, Buenos Aires",
  "Municipalidad de Bella Vista, Corrientes",
  "Municipalidad de Goya, Corrientes",
  "Municipalidad de Santa Lucía, Corrientes",
  "Municipalidad de Presidente Roque Sáenz Peña, Chaco",
  "Luciano S.A.",
  "IARSA",
  "Way Maker S.A.",
  "Ente de la Movilidad de Rosario, Santa Fe",
  "Obring S.A.",
  "Vial Agro S.A.",
  "Otros",
];

export const antecedentes =
  "Antecedentes de obras en varios puntos del país, como ser el Norte NEA-NOA, Ciudad Autónoma de Buenos Aires, Sur argentino y también en países limítrofes.";
