"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/cart-store";
import { countItems, subtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { applyDiscount } from "@/lib/discount";
import { DEPARTAMENTOS, DOC_TYPES, ciudadesDe } from "@/lib/geo";
import { SHIPPING_OPTIONS, shippingPrice } from "@/lib/shipping";

declare global {
  interface Window {
    fbq?: (
      action: "track" | "trackCustom" | "init",
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

const field = "w-full rounded border border-neutral-300 bg-white px-3 py-2";
const label = "mb-1 block text-sm font-medium";

// Checkout: datos de envío y de facturación; el pago se hace en Bold (link de pago creado en /api/checkout/bold).
// El carrito se vacía en /checkout/respuesta solo si el pago fue aprobado.
export default function CheckoutPage() {
  const { items } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [correo, setCorreo] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [envioId, setEnvioId] = useState(SHIPPING_OPTIONS[0].id);
  const [codigo, setCodigo] = useState("");
  const [applied, setApplied] = useState<{ codigo: string; porcentaje: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const hasTrackedCheckout = useRef(false);

  const sub = subtotal(items);
  const discount = applied ? applyDiscount(sub, applied.porcentaje) : 0;
  const envio = SHIPPING_OPTIONS.find((o) => o.id === envioId) ?? SHIPPING_OPTIONS[0];
  const shipping = shippingPrice(envio, sub);
  const payTotal = sub - discount + shipping;

  // Dispara InitiateCheckout una sola vez al entrar al checkout con productos en el carrito
  useEffect(() => {
    if (items.length === 0 || hasTrackedCheckout.current) return;
    if (typeof window === "undefined" || typeof window.fbq !== "function") return;

    hasTrackedCheckout.current = true;

    window.fbq("track", "InitiateCheckout", {
      value: payTotal,
      currency: "COP",
      num_items: countItems(items),
      content_ids: items.map((i) => i.skuId),
      contents: items.map((i) => ({
        id: i.skuId,
        quantity: i.quantity,
        item_price: i.price,
      })),
      content_type: "product",
    });
  }, [items, payTotal]);

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-neutral-600">Tu carrito está vacío.</p>
        <Link href="/productos" className="mt-4 inline-block underline">Ver productos</Link>
      </main>
    );
  }

  const applyCoupon = async () => {
    setCouponMsg(null);
    setApplied(null);
    try {
      const res = await fetch("/api/checkout/cupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setApplied(data);
      else setCouponMsg(data.error ?? "No se pudo validar el código");
    } catch {
      setCouponMsg("No se pudo validar el código");
    }
  };

  const pay = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout/bold", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Solo se envían SKU y cantidades: el precio, el descuento y el envío los calcula el servidor
        body: JSON.stringify({
          items: items.map((i) => ({ skuId: i.skuId, quantity: i.quantity })),
          cupon: applied?.codigo,
          envio: envioId,
          cliente: {
            nombre: String(form.get("nombre") ?? ""),
            correo: String(form.get("correo") ?? ""),
            documentoTipo: String(form.get("documentoTipo") ?? ""),
            documento: String(form.get("documento") ?? ""),
            departamento,
            ciudad,
            direccion: String(form.get("direccion") ?? ""),
            direccionExtra: String(form.get("direccionExtra") ?? ""),
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error ?? `No se pudo generar el pago (error ${res.status}). Revisa la terminal del servidor.`);
    } catch {
      setError("No se pudo conectar con el servidor de pagos.");
    }
    setLoading(false);
  };

  return (
    <main className="mx-auto grid max-w-screen-lg gap-10 px-4 py-8 md:grid-cols-2">
      <form className="space-y-4" onSubmit={pay}>
        <h1 className="text-2xl font-semibold">Datos de envío</h1>

        <div>
          <label className={label} htmlFor="nombre">Nombre completo</label>
          <input id="nombre" required name="nombre" type="text" autoComplete="name" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            required
            name="correo"
            type="email"
            autoComplete="email"
            className={field}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_1.4fr]">
          <div>
            <label className={label} htmlFor="documentoTipo">Tipo de documento</label>
            <select id="documentoTipo" required name="documentoTipo" defaultValue="CC" className={field}>
              {DOC_TYPES.map((t) => (
                <option key={t.id} value={t.id}>{t.id} · {t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="documento">Número de documento</label>
            <input id="documento" required name="documento" type="text" inputMode="text" minLength={5} maxLength={20} pattern="[A-Za-z0-9\-]{5,20}" title="Entre 5 y 20 letras o números" className={field} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="departamento">Departamento</label>
            <select
              id="departamento"
              required
              value={departamento}
              onChange={(e) => {
                setDepartamento(e.target.value);
                setCiudad("");
              }}
              className={field}
            >
              <option value="">Selecciona…</option>
              {DEPARTAMENTOS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="ciudad">Ciudad</label>
            <select id="ciudad" required value={ciudad} onChange={(e) => setCiudad(e.target.value)} disabled={!departamento} className={`${field} disabled:bg-neutral-100`}>
              <option value="">{departamento ? "Selecciona…" : "Elige un departamento"}</option>
              {ciudadesDe(departamento).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={label} htmlFor="direccion">Dirección</label>
          <input id="direccion" required name="direccion" type="text" autoComplete="address-line1" placeholder="Calle 10 # 20-30" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="direccionExtra">Descripción adicional <span className="font-normal text-neutral-500">(opcional)</span></label>
          <input id="direccionExtra" name="direccionExtra" type="text" maxLength={200} autoComplete="address-line2" placeholder="Apartamento, torre, casa, referencias de ubicación" className={field} />
        </div>

        <fieldset>
          <legend className={label}>Opciones de envío</legend>
          <div className="space-y-2">
            {SHIPPING_OPTIONS.map((o) => {
              const price = shippingPrice(o, sub);
              return (
                <label key={o.id} className={`flex cursor-pointer items-center justify-between gap-4 rounded border px-3 py-3 text-sm ${envioId === o.id ? "border-black" : "border-neutral-300"}`}>
                  <span className="flex items-center gap-3">
                    <input type="radio" name="envio" value={o.id} checked={envioId === o.id} onChange={() => setEnvioId(o.id)} />
                    <span>
                      <span className="block font-medium">{o.nombre}</span>
                      <span className="block text-neutral-500">Entrega en {o.dias}</span>
                    </span>
                  </span>
                  <span className="font-medium">{price === 0 ? "Gratis" : formatPrice(price)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="text-sm">
          <span className="mb-1 block font-medium">Código de descuento</span>
          <div className="flex gap-2">
            <input
              value={codigo}
              onChange={(e) => {
                setCodigo(e.target.value);
                setApplied(null);
                setCouponMsg(null);
              }}
              placeholder="PILATOS10-XXXXXX"
              aria-label="Código de descuento"
              className="w-full rounded border border-neutral-300 px-3 py-2 uppercase"
            />
            <button type="button" onClick={applyCoupon} disabled={!codigo.trim()} className="border border-black px-4 text-sm font-semibold disabled:opacity-40">
              Aplicar
            </button>
          </div>
          {applied && <p role="status" className="mt-1 text-emerald-700">Código aplicado: {applied.porcentaje}% de descuento.</p>}
          {couponMsg && <p role="alert" className="mt-1 text-red-600">{couponMsg}</p>}
        </div>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-50"
        >
          {loading ? "Procesando…" : "Ir al pago"}
        </button>
        <p className="text-xs text-neutral-500">Total a pagar: {formatPrice(payTotal)}. Serás redirigido a Bold para completar el pago de forma segura.</p>
      </form>

      <section aria-label="Resumen del pedido">
        <h2 className="mb-4 text-lg font-semibold">Resumen ({countItems(items)} productos)</h2>
        <ul className="divide-y divide-neutral-100 text-sm">
          {items.map((i) => (
            <li key={i.skuId} className="flex justify-between gap-4 py-3">
              <span>
                {i.quantity} × {i.name}
                <span className="block text-neutral-500">
                  {[i.color, i.size && `Talla ${i.size}`].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span>{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-1 border-t border-neutral-200 pt-4 text-sm">
          <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(sub)}</span></p>
          {discount > 0 && (
            <p className="flex justify-between text-emerald-700"><span>Descuento {applied?.porcentaje}%</span><span>-{formatPrice(discount)}</span></p>
          )}
          <p className="flex justify-between"><span>Envío ({envio.dias})</span><span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span></p>
          <p className="flex justify-between pt-2 text-base font-semibold"><span>Total</span><span>{formatPrice(payTotal)}</span></p>
        </div>
      </section>
    </main>
  );
}