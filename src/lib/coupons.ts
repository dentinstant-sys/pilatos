import { doc, getDoc, type Firestore } from "firebase/firestore";
import { COUPON_RE, normalizeCode } from "./discount";

export type CouponCheck = { ok: true; codigo: string; porcentaje: number } | { ok: false; error: string };

// Un cupón vale si existe y no se ha usado. Sirve para cualquier correo, pero una sola vez.
export async function checkCoupon(db: Firestore, rawCode: unknown): Promise<CouponCheck> {
  const codigo = normalizeCode(rawCode);
  if (!COUPON_RE.test(codigo)) return { ok: false, error: "Código de descuento inválido" };

  const snap = await getDoc(doc(db, "cupones", codigo));
  if (!snap.exists()) return { ok: false, error: "Código de descuento inválido" };
  const c = snap.data();
  if (c.usado) return { ok: false, error: "Este código ya fue usado" };
  return { ok: true, codigo, porcentaje: Number(c.porcentaje) || 0 };
}
