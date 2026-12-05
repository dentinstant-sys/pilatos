import { collection, doc, getDoc, getDocs, query, where, type Firestore } from "firebase/firestore";
import { COUPON_RE, normalizeCode, normalizeEmail } from "./discount";

export type CouponCheck = { ok: true; codigo: string; porcentaje: number } | { ok: false; error: string };

// Un cupón vale si existe, no se ha usado, es del correo que compra y ese correo no tiene compras pagadas
export async function checkCoupon(db: Firestore, rawCode: unknown, rawEmail: unknown): Promise<CouponCheck> {
  const codigo = normalizeCode(rawCode);
  const correo = normalizeEmail(rawEmail);
  if (!COUPON_RE.test(codigo)) return { ok: false, error: "Código de descuento inválido" };
  if (!correo) return { ok: false, error: "Escribe tu correo para validar el código" };

  const snap = await getDoc(doc(db, "cupones", codigo));
  if (!snap.exists()) return { ok: false, error: "Código de descuento inválido" };
  const c = snap.data();
  if (c.usado) return { ok: false, error: "Este código ya fue usado" };
  if (c.correo !== correo) return { ok: false, error: "Este código pertenece a otro correo. Usa el correo con el que te suscribiste." };

  const previous = await getDocs(query(collection(db, "pedidos"), where("cliente.correo", "==", correo)));
  if (previous.docs.some((d) => ["Pagado", "Enviado", "Entregado"].includes(d.data().estado))) {
    return { ok: false, error: "El descuento es solo para la primera compra" };
  }
  return { ok: true, codigo, porcentaje: Number(c.porcentaje) || 0 };
}
