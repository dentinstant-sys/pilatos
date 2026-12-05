import { randomInt } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { doc, getDoc, serverTimestamp, writeBatch } from "firebase/firestore";
import { getServerDb } from "@/lib/firebase-server";
import { COUPON_PREFIX, WELCOME_PERCENT, isEmail, normalizeEmail } from "@/lib/discount";

const clean = (v: unknown, max = 80) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin O/0 ni I/1 para que no se confundan
const newCode = () => COUPON_PREFIX + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const nombre = clean(body?.nombre);
  const apellido = clean(body?.apellido);
  const telefono = clean(body?.telefono, 25);
  const correo = normalizeEmail(body?.correo);
  if (!nombre || !apellido) return NextResponse.json({ error: "Escribe tu nombre y apellido" }, { status: 400 });
  if (!/^[\d\s+()-]{7,25}$/.test(telefono)) return NextResponse.json({ error: "Teléfono inválido" }, { status: 400 });
  if (!isEmail(correo)) return NextResponse.json({ error: "Correo inválido" }, { status: 400 });

  try {
    const db = await getServerDb();
    const subRef = doc(db, "suscriptores", correo);
    const existing = await getDoc(subRef);
    if (existing.exists()) {
      const codigo = String(existing.data().codigo);
      const cupon = await getDoc(doc(db, "cupones", codigo));
      return NextResponse.json({ yaSuscrito: true, usado: cupon.data()?.usado === true, codigo, porcentaje: WELCOME_PERCENT });
    }

    let codigo = newCode();
    for (let i = 0; i < 3 && (await getDoc(doc(db, "cupones", codigo))).exists(); i++) codigo = newCode();

    const batch = writeBatch(db);
    batch.set(subRef, { nombre, apellido, telefono, correo, codigo, creadoEn: serverTimestamp() });
    batch.set(doc(db, "cupones", codigo), { codigo, correo, porcentaje: WELCOME_PERCENT, usado: false, creadoEn: serverTimestamp() });
    await batch.commit();
    return NextResponse.json({ codigo, porcentaje: WELCOME_PERCENT });
  } catch (e) {
    console.error("Error en newsletter:", e);
    return NextResponse.json({ error: "No se pudo completar la suscripción. Inténtalo de nuevo." }, { status: 500 });
  }
}
