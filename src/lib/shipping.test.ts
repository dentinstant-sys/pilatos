import { describe, it, expect } from "vitest";
import { FREE_SHIPPING_FROM, SHIPPING_OPTIONS, findShipping, shippingPrice } from "./shipping";
import { ciudadValida, documentoValido } from "./geo";

describe("envío y datos de entrega", () => {
  it("encuentra la opción y la hace gratis desde el mínimo", () => {
    const o = findShipping("estandar")!;
    expect(o.dias).toBe("4 a 8 días hábiles");
    expect(shippingPrice({ ...SHIPPING_OPTIONS[0], precio: 15000 }, FREE_SHIPPING_FROM)).toBe(0);
    expect(shippingPrice({ ...SHIPPING_OPTIONS[0], precio: 15000 }, FREE_SHIPPING_FROM - 1)).toBe(15000);
    expect(findShipping("otra")).toBeUndefined();
  });
  it("valida ciudad dentro de su departamento", () => {
    expect(ciudadValida("Antioquia", "Medellín")).toBe(true);
    expect(ciudadValida("Antioquia", "Cali")).toBe(false);
  });
  it("valida documento", () => {
    expect(documentoValido("CC", "1234567890")).toBe(true);
    expect(documentoValido("XX", "1234567890")).toBe(false);
    expect(documentoValido("CC", "12")).toBe(false);
  });
});
