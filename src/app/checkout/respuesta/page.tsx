"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/store/cart-store";
import { countItems, subtotal } from "@/lib/cart";

declare global {
  interface Window {
    fbq?: (
      action: "track" | "trackCustom" | "init",
      eventName: string,
      params?: Record<string, unknown>,
      options?: { eventID?: string }
    ) => void;
  }
}

const MESSAGES: Record<string, { title: string; text: string }> = {
  approved: { title: "¡Pago aprobado!", text: "Recibimos tu pago. Gracias por tu compra." },
  pending: { title: "Pago en proceso", text: "Tu pago está pendiente de confirmación." },
  processing: { title: "Pago en proceso", text: "Tu pago está pendiente de confirmación." },
  rejected: { title: "Pago rechazado", text: "El pago no fue aprobado. Puedes intentarlo de nuevo." },
  failed: { title: "El pago falló", text: "No se pudo completar el pago. Puedes intentarlo de nuevo." },
};

function Respuesta() {
  const params = useSearchParams();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const hasTrackedRef = useRef(false);

  const status = params.get("bold-tx-status") ?? "";
  const orderId = params.get("bold-order-id") ?? params.get("orderId");
  const msg = MESSAGES[status] ?? {
    title: "Resultado del pago",
    text: "No pudimos confirmar el estado del pago.",
  };
  const approved = status === "approved";

  // Dispara Purchase una sola vez con los datos del carrito y luego lo vacía
  useEffect(() => {
    if (!approved || hasTrackedRef.current) return;
    hasTrackedRef.current = true;

    const storageKey = orderId ? `meta_purchase_${orderId}` : "meta_purchase_last";
    const alreadyTracked =
      typeof window !== "undefined" && Boolean(window.sessionStorage.getItem(storageKey));

    if (!alreadyTracked && typeof window !== "undefined" && typeof window.fbq === "function" && items.length > 0) {
      window.fbq(
        "track",
        "Purchase",
        {
          value: subtotal(items),
          currency: "COP",
          num_items: countItems(items),
          content_ids: items.map((i) => i.skuId),
          contents: items.map((i) => ({
            id: i.skuId,
            quantity: i.quantity,
            item_price: i.price,
          })),
          content_type: "product",
          ...(orderId ? { order_id: orderId } : {}),
        },
        orderId ? { eventID: orderId } : undefined
      );

      window.sessionStorage.setItem(storageKey, "1");
    }

    clear();
  }, [approved, orderId, items, clear]);

  return (
    <main className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">{msg.title}</h1>
      <p className="mt-2 text-neutral-600">{msg.text}</p>
      {orderId && (
        <p className="mt-2 text-sm text-neutral-500">
          Referencia: <strong>{orderId}</strong>
        </p>
      )}
      <div className="mt-6 flex justify-center gap-6 text-sm">
        {!approved && (
          <Link href="/checkout" className="underline">
            Volver al checkout
          </Link>
        )}
        <Link href="/productos" className="underline">
          Seguir comprando
        </Link>
      </div>
    </main>
  );
}

export default function RespuestaPage() {
  return (
    <Suspense fallback={null}>
      <Respuesta />
    </Suspense>
  );
}