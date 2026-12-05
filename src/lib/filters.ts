import type { Product } from "./types";

export type SortKey = "relevancia" | "precio-asc" | "precio-desc" | "descuento";

export type Filters = {
  q: string;
  brands: string[];
  categories: string[];
  sizes: string[];
  colors: string[];
  min?: number;
  max?: number;
  sort: SortKey;
  page: number;
};

export type Params = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const list = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v.join(",") : (v ?? ""))
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const num = (v: string | string[] | undefined) => {
  const n = Number(first(v));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Convierte los searchParams de la URL en un objeto de filtros tipado. */
export function parseFilters(p: Params): Filters {
  const sort = first(p.orden);
  return {
    q: first(p.q) ?? "",
    brands: list(p.marca),
    categories: list(p.categoria),
    sizes: list(p.talla),
    colors: list(p.color),
    min: num(p.min),
    max: num(p.max),
    sort: sort === "precio-asc" || sort === "precio-desc" || sort === "descuento" ? sort : "relevancia",
    page: Math.floor(num(p.pagina) ?? 1),
  };
}

export function filterProducts(products: Product[], f: Filters): Product[] {
  const q = norm(f.q);
  const out = products.filter(
    (p) =>
      (!q || norm(`${p.name} ${p.brand} ${p.category}`).includes(q)) &&
      (!f.brands.length || f.brands.includes(p.brand)) &&
      (!f.categories.length || f.categories.includes(p.category)) &&
      (!f.sizes.length || p.sizes.some((s) => f.sizes.includes(s))) &&
      (!f.colors.length || p.colors.some((c) => f.colors.includes(c))) &&
      (f.min === undefined || p.price >= f.min) &&
      (f.max === undefined || p.price <= f.max),
  );

  if (f.sort === "precio-asc") return [...out].sort((a, b) => a.price - b.price);
  if (f.sort === "precio-desc") return [...out].sort((a, b) => b.price - a.price);
  if (f.sort === "descuento") return [...out].sort((a, b) => b.discount - a.discount);
  return out;
}

// ---------- facetas (las opciones de cada filtro con su contador) ----------

const LETTER_SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL", "U"];

export function compareSizes(a: string, b: string): number {
  const ia = LETTER_SIZES.indexOf(a.toUpperCase());
  const ib = LETTER_SIZES.indexOf(b.toUpperCase());
  if (ia !== -1 && ib !== -1) return ia - ib;
  if (ia !== -1) return -1; // las tallas con letras van antes que las numéricas
  if (ib !== -1) return 1;
  return parseFloat(a.replace(",", ".")) - parseFloat(b.replace(",", "."));
}

export type FacetOption = { value: string; count: number };

export function facet(items: Product[], pick: (p: Product) => string[], order: "count" | "size" = "count"): FacetOption[] {
  const counts = new Map<string, number>();
  for (const p of items) for (const v of new Set(pick(p))) counts.set(v, (counts.get(v) ?? 0) + 1);
  const out = [...counts].map(([value, count]) => ({ value, count }));
  return order === "size"
    ? out.sort((a, b) => compareSizes(a.value, b.value))
    : out.sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, "es"));
}

/**
 * Facetas "disyuntivas": el contador de cada filtro se calcula aplicando todos los
 * demás filtros pero no el propio, así puedes seguir marcando más opciones del mismo grupo.
 */
export function getFacets(all: Product[], f: Filters) {
  return {
    marca: facet(filterProducts(all, { ...f, brands: [] }), (p) => [p.brand]),
    categoria: facet(filterProducts(all, { ...f, categories: [] }), (p) => [p.category]),
    talla: facet(filterProducts(all, { ...f, sizes: [] }), (p) => p.sizes, "size"),
    color: facet(filterProducts(all, { ...f, colors: [] }), (p) => p.colors),
  };
}

/** Construye una URL conservando los parámetros actuales y cambiando solo los indicados. */
export function buildHref(base: string, params: Params, overrides: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    const val = first(v);
    if (val) sp.set(k, val);
  }
  for (const [k, v] of Object.entries(overrides)) {
    if (v === undefined) sp.delete(k);
    else sp.set(k, v);
  }
  const qs = sp.toString();
  return qs ? `${base}?${qs}` : base;
}
