import { NextRequest, NextResponse } from "next/server";
import { getAllProducts } from "@/lib/products";
import { priceOrder } from "@/lib/order";
import { db } from "@/lib/firebase";
import { checkCoupon } from "@/lib/coupons";
import { applyDiscount, normalizeEmail } from "@/lib/discount";
import { ciudadValida, documentoValido } from "@/lib/geo";
import { sendEmail } from "@/lib/email";
import { buildOrderEmail } from "@/lib/order-email";
import { findShipping, shippingPrice } from "@/lib/shipping";
import { doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const BOLD_URL = "https://integrations.api.bold.co/online/link/v1";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.BOLD_API_KEY?.trim(); // trim: un espacio o salto de línea al pegar el secreto hace que Bold responda 403
    if (!apiKey) {
      console.error("Falta BOLD_API_KEY en .env.local");
      return NextResponse.json({ error: "Pagos no configurados" }, { status: 500 });
    }

    const body = await req.json().catch(() => null);
    // El total se recalcula aquí con el catálogo: lo que mande el navegador solo se usa para saber qué SKU y cuántos
    const priced = priceOrder(body?.items, await getAllProducts());
    if (!priced.ok) return NextResponse.json({ error: priced.error }, { status: 400 });
    const { total: subtotal, items } = priced.order;

    const cliente = {
      nombre: clean(body?.cliente?.nombre),
      correo: normalizeEmail(body?.cliente?.correo),
      documentoTipo: clean(body?.cliente?.documentoTipo, 5),
      documento: clean(body?.cliente?.documento, 20),
      departamento: clean(body?.cliente?.departamento),
      ciudad: clean(body?.cliente?.ciudad),
      direccion: clean(body?.cliente?.direccion),
      ...(clean(body?.cliente?.direccionExtra, 200) && { direccionExtra: clean(body?.cliente?.direccionExtra, 200) }),
    };
    if (!cliente.nombre || !cliente.correo || !cliente.direccion) {
      return NextResponse.json({ error: "Completa todos los datos de envío" }, { status: 400 });
    }
    if (!documentoValido(cliente.documentoTipo, cliente.documento)) {
      return NextResponse.json({ error: "Revisa el tipo y el número de documento" }, { status: 400 });
    }
    if (!ciudadValida(cliente.departamento, cliente.ciudad)) {
      return NextResponse.json({ error: "Selecciona un departamento y una ciudad válidos" }, { status: 400 });
    }
    const envioOpt = findShipping(body?.envio);
    if (!envioOpt) return NextResponse.json({ error: "Selecciona una opción de envío" }, { status: 400 });
    const email = cliente.correo;

    // El descuento de bienvenida se valida y se calcula aquí; el navegador solo manda el código
    let cupon: string | undefined;
    let descuento = 0;
    if (clean(body?.cupon, 40)) {
      const c = await checkCoupon(db, body.cupon);
      if (!c.ok) return NextResponse.json({ error: c.error }, { status: 400 });
      cupon = c.codigo;
      descuento = applyDiscount(subtotal, c.porcentaje);
    }
    // El envío se decide aquí con el subtotal de productos (antes del descuento)
    const envio = { id: envioOpt.id, nombre: envioOpt.nombre, dias: envioOpt.dias, precio: shippingPrice(envioOpt, subtotal) };
    const total = subtotal - descuento + envio.precio;
    const orderId = `PT-${Date.now()}`;

    const origin = process.env.NEXT_PUBLIC_SITE_URL ?? req.nextUrl.origin;
    // Bold solo acepta callbacks https: en localhost se omite y, tras pagar, el cliente se queda en la página de Bold
    const callback = origin.startsWith("https://") ? `${origin}/checkout/respuesta?orderId=${orderId}` : undefined;

    const createLink = (withCallback: boolean) =>
      fetch(BOLD_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `x-api-key ${apiKey}` },
        body: JSON.stringify({
          amount_type: "CLOSE",
          amount: { currency: "COP", total_amount: total, tip_amount: 0 },
          description: `Pedido ${orderId} (${items.length} ${items.length === 1 ? "producto" : "productos"})`,
          ...(withCallback && callback && { callback_url: callback }),
          ...(email && { payer_email: email }),
        }),
      });

    let res = await createLink(true);
    // En local no se manda callback_url y funciona; si en producción Bold responde 403 con él, se reintenta sin él para saber
    // si el problema es la URL de retorno (el pago funciona igual, pero el cliente no vuelve solo a /checkout/respuesta)
    if (res.status === 403 && callback) {
      console.warn("Bold respondió 403 con callback_url:", callback, "- se reintenta sin callback_url");
      const retry = await createLink(false);
      if (retry.ok) console.warn("Con callback_url Bold rechaza; sin él funciona. Revisa el dominio de retorno en tu cuenta de Bold.");
      res = retry;
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("Error de Bold API:", res.status, JSON.stringify(data));
      const rejected = res.status === 401 || res.status === 403;
      return NextResponse.json(
        {
          error: rejected
            ? "Bold rechazó las credenciales de pago. Revisa la llave BOLD_API_KEY del servidor."
            : data.errors?.[0]?.message || data.message || "Error al conectar con Bold",
        },
        { status: 502 },
      );
    }

    const url = data.payload?.url;
    if (!url) {
      console.error("Bold no devolvió URL:", JSON.stringify(data));
      return NextResponse.json({ error: "No se pudo generar el enlace de pago" }, { status: 500 });
    }

    // El cupón se consume ahora. Las reglas de Firestore solo dejan pasarlo de no usado a usado, así que si dos
    // pagos intentan usar el mismo código a la vez, solo uno lo consigue.
    if (cupon) {
      try {
        await updateDoc(doc(db, "cupones", cupon), { usado: true, usadoEn: serverTimestamp(), pedido: orderId });
      } catch {
        return NextResponse.json({ error: "Este código ya fue usado" }, { status: 400 });
      }
    }

    // Se registra el pedido como Pendiente para que aparezca en el panel de administración
    try {
      await setDoc(doc(db, "pedidos", orderId), {
        orderId,
        cliente,
        items,
        subtotal,
        descuento,
        envio,
        ...(cupon && { cupon }),
        total,
        metodoPago: "Bold",
        estado: "Pendiente",
        boldUrl: url,
        ...(typeof data.payload?.payment_link === "string" && { boldLinkId: data.payload.payment_link }),
        fechaCreacion: serverTimestamp(),
        fechaTexto: new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" }),
      });
    } catch (err) {
      console.error("No se pudo guardar el pedido en Firestore:", err);
      return NextResponse.json({ error: "No se pudo registrar el pedido. Inténtalo de nuevo." }, { status: 500 });
    }

    // Correo de confirmación con el resumen y el enlace de pago. Si falla, la compra sigue igual.
    await sendEmail(
      buildOrderEmail({ orderId, cliente, items, subtotal, descuento, envio, total, cupon, payUrl: url }),
    );

    return NextResponse.json({ url, orderId });
  } catch (err) {
    console.error("Error interno en checkout de Bold:", err);
    return NextResponse.json({ error: "Error procesando la solicitud de pago" }, { status: 500 });
  }
}
