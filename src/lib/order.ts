import type { Product } from "./types";

export type OrderLine = { skuId: string; quantity: number };
export type PricedItem = {
  skuId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  size: string | null;
  color: string | null;
};
export type PricedOrder = { total: number; items: PricedItem[] };
export type PriceResult = { ok: true; order: PricedOrder } | { ok: false; error: string };

const MAX_LINES = 50;

// Calcula el total en el servidor con los precios del catálogo. Nunca se confía en el precio que manda el navegador.
export function priceOrder(lines: unknown, catalog: Product[]): PriceResult {
  if (!Array.isArray(lines) || lines.length === 0) return { ok: false, error: "El carrito está vacío" };
  if (lines.length > MAX_LINES) return { ok: false, error: "Demasiados productos en el pedido" };

  const bySku = new Map<string, { product: Product; price: number; stock: number; available: boolean; size: string | null; color: string | null }>();
  for (const p of catalog) {
    for (const s of p.skus) bySku.set(s.id, { product: p, price: s.price, stock: s.stock, available: s.available, size: s.size, color: s.color });
  }

  const merged = new Map<string, number>();
  for (const raw of lines) {
    const skuId = typeof raw?.skuId === "string" ? raw.skuId : "";
    const quantity = Number(raw?.quantity);
    if (!skuId || !Number.isInteger(quantity) || quantity < 1) return { ok: false, error: "Producto o cantidad inválidos" };
    merged.set(skuId, (merged.get(skuId) ?? 0) + quantity);
  }

  const items: PricedItem[] = [];
  let total = 0;
  for (const [skuId, quantity] of merged) {
    const found = bySku.get(skuId);
    if (!found || !found.available) return { ok: false, error: "Un producto ya no está disponible" };
    if (quantity > found.stock) return { ok: false, error: `Stock insuficiente para ${found.product.name}` };
    items.push({ skuId, name: found.product.name, quantity, unitPrice: found.price, size: found.size, color: found.color });
    total += found.price * quantity;
  }

  total = Math.round(total);
  if (!Number.isFinite(total) || total <= 0) return { ok: false, error: "El monto no es válido" };
  return { ok: true, order: { total, items } };
}
