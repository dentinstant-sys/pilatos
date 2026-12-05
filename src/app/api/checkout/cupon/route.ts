import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { checkCoupon } from "@/lib/coupons";

// Validación para mostrar el descuento en el checkout. El total real lo vuelve a calcular /api/checkout/bold.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  try {
    const r = await checkCoupon(db, body?.codigo);
    return r.ok ? NextResponse.json({ codigo: r.codigo, porcentaje: r.porcentaje }) : NextResponse.json({ error: r.error }, { status: 400 });
  } catch (e) {
    console.error("Error validando cupón:", e);
    return NextResponse.json({ error: "No se pudo validar el código" }, { status: 500 });
  }
}
