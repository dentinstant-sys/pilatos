import { unstable_cache } from "next/cache";
import { collection, getDocs } from "firebase/firestore";
import type { Product } from "./types";
import { normalizeProduct } from "./normalize";
import { db } from "./firebase";

const num = (n: unknown) => (typeof n === "number" && Number.isFinite(n) ? n : 0);
const strs = (a: unknown) => (Array.isArray(a) ? a.filter((x): x is string => typeof x === "string") : []);

// Catálogo: colección "productos" de Firestore (se administra desde tienda-admin). Se copian campo a campo para que el resultado sea JSON puro (cache)
const fetchProducts = unstable_cache(
  async (): Promise<Product[]> => {
    const snap = await Promise.race([
      getDocs(collection(db, "productos")),
      new Promise<never>((_, rej) => setTimeout(() => rej(new Error("Firestore timeout")), 5000)),
    ]);
    return snap.docs
      .map((d) => d.data())
      .filter((d) => d.activo !== false && typeof d.slug === "string" && Array.isArray(d.skus) && strs(d.images).length > 0)
      .map((d) =>
        normalizeProduct({
          id: String(d.id ?? d.slug),
          slug: d.slug,
          name: String(d.name ?? ""),
          brand: String(d.brand ?? ""),
          description: String(d.description ?? ""),
          category: String(d.category ?? ""),
          categoryPath: strs(d.categoryPath),
          price: num(d.price),
          listPrice: num(d.listPrice),
          discount: num(d.discount),
          images: strs(d.images),
          sizes: strs(d.sizes),
          colors: strs(d.colors),
          available: d.available === true,
          skus: (d.skus as Product["skus"]).map((s) => ({
            id: String(s.id),
            size: s.size ?? null,
            color: s.color ?? null,
            price: num(s.price),
            listPrice: num(s.listPrice),
            stock: num(s.stock),
            available: s.available === true && num(s.stock) > 0,
          })),
        }),
      );
  },
  ["productos-firestore"],
  { revalidate: 60, tags: ["productos"] },
);

export async function getAllProducts(): Promise<Product[]> {
  try {
    return await fetchProducts();
  } catch (e) {
    console.error("No se pudieron leer los productos de Firestore:", e);
    return [];
  }
}

export async function findProduct(slug: string) {
  return (await getAllProducts()).find((p) => p.slug === slug);
}
