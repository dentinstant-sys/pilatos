import data from "@/content/home.json";

export type Banner = { img: string; href: string; alt?: string };
// Cada bloque tiene su versión de escritorio y, si el sitio original usa otra imagen en móvil, la de móvil
export type Slot = { desktop: Banner[]; mobile: Banner[] };
export type Promesa = { img: string; href: string; texto: string };

export type HomeContent = {
  cinta: Slot;
  hero: Slot;
  descuento: Slot;
  departamentos: Slot;
  categorias: Slot;
  tituloLooks: string;
  promesas: Promesa[];
  tituloMarcas: string;
  marcas: Slot;
  devolucion: Slot;
  h1: string;
  seo: string;
};

// Contenido de la home. Se refresca con `npm run home:sync` (scripts/sincronizar-home.mjs)
export const home = data as HomeContent;
