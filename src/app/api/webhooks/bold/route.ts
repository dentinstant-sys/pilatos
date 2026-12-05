import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { collection, doc, getDoc, getDocs, limit, query, serverTimestamp, updateDoc, where, type Firestore } from "firebase/firestore";
import { getServerDb } from "@/lib/firebase-server";

// Webhook de Bold: configúralo en el panel de Bold (Integraciones > Webhooks) apuntando a https://TU-DOMINIO/api/webhooks/bold
// Firma: HMAC-SHA256 (hex) del cuerpo en base64, con la llave secreta de Bold (en pruebas la llave es una cadena vacía),
// que llega en la cabecera x-bold-signature. Variable de entorno: BOLD_SECRET_KEY (en pruebas, déjala vacía pero definida).
function validSignature(raw: string, header: string, secret: string) {
  const expected = createHmac("sha256", secret).update(Buffer.from(raw, "utf8").toString("base64")).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(header.trim().toLowerCase());
  return a.length === b.length && timingSafeEqual(a, b);
}

async function findOrder(db: Firestore, refs: string[]) {
  for (const ref of refs) {
    const byId = await getDoc(doc(db, "pedidos", ref));
    if (byId.exists()) return byId;
    const byLink = await getDocs(query(collection(db, "pedidos"), where("boldLinkId", "==", ref), limit(1)));
    if (!byLink.empty) return byLink.docs[0];
  }
  return null;
}

export async function POST(req: NextRequest) {
  const secret = process.env.BOLD_SECRET_KEY;
  if (secret === undefined) {
    console.error("Webhook de Bold: falta BOLD_SECRET_KEY en .env.local (en pruebas puede ir vacía: BOLD_SECRET_KEY=)");
    return NextResponse.json({ error: "No configurado" }, { status: 500 });
  }

  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-bold-signature") ?? "", secret)) {
    console.warn("Webhook de Bold con firma inválida");
    return NextResponse.json({ error: "Firma inválida" }, { status: 401 });
  }

  let event: { type?: string; subject?: string; data?: Record<string, unknown> };
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const data = (event.data ?? {}) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  const nextState = event.type === "SALE_APPROVED" ? "Pagado" : event.type === "VOID_APPROVED" ? "Cancelado" : null;
  if (!nextState) return NextResponse.json({ ok: true, ignorado: event.type ?? null }); // otros eventos: se acusa recibo sin hacer nada

  try {
    const db = await getServerDb();
    const refs = [data.metadata?.reference, data.reference, event.subject, data.payment_link, data.link_id].filter(
      (r): r is string => typeof r === "string" && r.length > 0 && !r.includes("/"),
    );
    const order = await findOrder(db, [...new Set(refs)]);
    if (!order) {
      // 200 para que Bold no reintente sin parar; el cuerpo queda en el log para ajustar cómo se busca el pedido
      console.warn("Webhook de Bold: pedido no encontrado. Referencias:", refs, "Cuerpo:", raw.slice(0, 1500));
      return NextResponse.json({ ok: true, pedido: null });
    }

    const o = order.data();
    const paid = Number(data.amount?.total ?? data.amount?.total_amount ?? data.amount);
    if (nextState === "Pagado" && Number.isFinite(paid) && paid !== o.total) {
      console.error(`Webhook de Bold: el monto pagado (${paid}) no coincide con el pedido ${order.id} (${o.total}). No se marca como pagado.`);
      return NextResponse.json({ ok: true, monto: "no coincide" });
    }
    const allowed = nextState === "Pagado" ? o.estado === "Pendiente" : o.estado !== "Cancelado";
    if (allowed) {
      await updateDoc(order.ref, {
        estado: nextState,
        actualizadoEn: serverTimestamp(),
        ...(typeof data.payment_id === "string" && { boldPaymentId: data.payment_id }),
      });
      if (nextState === "Pagado" && typeof o.cupon === "string") {
        await updateDoc(doc(db, "cupones", o.cupon), { usado: true, usadoEn: serverTimestamp(), pedido: order.id });
      }
    }
    return NextResponse.json({ ok: true, pedido: order.id, estado: allowed ? nextState : o.estado });
  } catch (e) {
    console.error("Error procesando webhook de Bold:", e);
    return NextResponse.json({ error: "Error interno" }, { status: 500 }); // Bold reintentará
  }
}
