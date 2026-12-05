import { NextRequest, NextResponse } from "next/server";
import { getServerDb } from "@/lib/firebase-server";
import { checkCoupon } from "@/lib/coupons";

// Validación para mostrar el descuento en el checkout. El total real lo vuelve a calcular /api/checkout/bold.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  try {
    const r = await checkCoupon(await getServerDb(), body?.codigo, body?.correo);
    return r.ok ? NextResponse.json({ codigo: r.codigo, porcentaje: r.porcentaje }) : NextResponse.json({ error: r.error }, { status: 400 });
  } catch (e) {
    console.error("Error validando cupón:", e);
    return NextResponse.json({ error: "No se pudo validar el código" }, { status: 500 });
  }
}
