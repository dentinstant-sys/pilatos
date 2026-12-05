import { describe, expect, it } from "vitest";
import { priceOrder } from "./order";
import type { Product } from "./types";

const product = {
  id: "1",
  name: "Camiseta",
  skus: [
    { id: "a", size: "M", color: null, price: 50000, listPrice: 80000, stock: 3, available: true },
    { id: "b", size: "L", color: null, price: 50000, listPrice: 80000, stock: 0, available: false },
  ],
} as unknown as Product;

describe("priceOrder", () => {
  it("suma con precios del catálogo y junta líneas repetidas", () => {
    const r = priceOrder([{ skuId: "a", quantity: 1 }, { skuId: "a", quantity: 2 }], [product]);
    expect(r).toMatchObject({ ok: true, order: { total: 150000 } });
  });
  it("rechaza carrito vacío, SKU inexistente y sin stock", () => {
    expect(priceOrder([], [product]).ok).toBe(false);
    expect(priceOrder([{ skuId: "zzz", quantity: 1 }], [product]).ok).toBe(false);
    expect(priceOrder([{ skuId: "b", quantity: 1 }], [product]).ok).toBe(false);
    expect(priceOrder([{ skuId: "a", quantity: 4 }], [product]).ok).toBe(false);
  });
  it("rechaza cantidades inválidas", () => {
    for (const quantity of [0, -1, 1.5, "x"]) {
      expect(priceOrder([{ skuId: "a", quantity }], [product]).ok).toBe(false);
    }
  });
});
