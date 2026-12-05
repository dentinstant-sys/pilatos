import { describe, it, expect } from "vitest";
import { applyDiscount, COUPON_RE, isEmail, normalizeCode } from "./discount";

describe("descuento de bienvenida", () => {
  it("calcula el 10% redondeado", () => {
    expect(applyDiscount(100000, 10)).toBe(10000);
    expect(applyDiscount(55984, 10)).toBe(5598);
  });
  it("valida el formato del código", () => {
    expect(COUPON_RE.test(normalizeCode(" pilatos10-ab12cd "))).toBe(true);
    expect(COUPON_RE.test("PILATOS10-AB1")).toBe(false);
    expect(COUPON_RE.test("OTRO-AB12CD")).toBe(false);
  });
  it("valida correos", () => {
    expect(isEmail("a@b.co")).toBe(true);
    expect(isEmail("a@b")).toBe(false);
  });
});
