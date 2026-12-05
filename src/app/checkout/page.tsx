"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/cart-store";
import { countItems, subtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { applyDiscount } from "@/lib/discount";

// Checkout: el formulario de envío se mantiene y el pago se hace en Bold (link de pago creado en /api/checkout/bold).
// El carrito se vacía en /checkout/respuesta solo si el pago fue aprobado.
export default function CheckoutPage() {
  const { items } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [correo, setCorreo] = useState("");
  const [codigo, setCodigo] = useState("");
  const [applied, setApplied] = useState<{ codigo: string; porcentaje: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const sub = subtotal(items);
  const discount = applied ? applyDiscount(sub, applied.porcentaje) : 0;
  const payTotal = sub - discount;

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
        body: JSON.stringify({ codigo, correo }),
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
        // Solo se envían SKU y cantidades: el precio lo calcula el servidor
        body: JSON.stringify({
          items: items.map((i) => ({ skuId: i.skuId, quantity: i.quantity })),
          cupon: applied?.codigo,
          cliente: {
            nombre: String(form.get("nombre") ?? ""),
            correo: String(form.get("correo") ?? ""),
            direccion: String(form.get("direccion") ?? ""),
            ciudad: String(form.get("ciudad") ?? ""),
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
        {[
          { name: "nombre", label: "Nombre completo", type: "text", autoComplete: "name" },
          { name: "correo", label: "Correo electrónico", type: "email", autoComplete: "email" },
          { name: "direccion", label: "Dirección", type: "text", autoComplete: "street-address" },
          { name: "ciudad", label: "Ciudad", type: "text", autoComplete: "address-level2" },
        ].map((f) => (
          <label key={f.name} className="block text-sm">
            <span className="mb-1 block font-medium">{f.label}</span>
            <input
              required
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              className="w-full rounded border border-neutral-300 px-3 py-2"
              {...(f.name === "correo" ? { value: correo, onChange: (e: React.ChangeEvent<HTMLInputElement>) => { setCorreo(e.target.value); setApplied(null); } } : {})}
            />
          </label>
        ))}
        <div className="text-sm">
          <span className="mb-1 block font-medium">Código de descuento</span>
          <div className="flex gap-2">
            <input
              value={codigo}
              onChange={(e) => { setCodigo(e.target.value); setApplied(null); setCouponMsg(null); }}
              placeholder="PILATOS10-XXXXXX"
              aria-label="Código de descuento"
              className="w-full rounded border border-neutral-300 px-3 py-2 uppercase"
            />
            <button type="button" onClick={applyCoupon} disabled={!codigo.trim() || !correo.trim()} className="border border-black px-4 text-sm font-semibold disabled:opacity-40">
              Aplicar
            </button>
          </div>
          {applied && <p role="status" className="mt-1 text-emerald-700">Código aplicado: {applied.porcentaje}% de descuento en tu primera compra.</p>}
          {couponMsg && <p role="alert" className="mt-1 text-red-600">{couponMsg}</p>}
          {!correo.trim() && codigo.trim() && <p className="mt-1 text-neutral-500">Escribe tu correo para validar el código.</p>}
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-50"
        >
          {loading ? "Procesando pago..." : `Pagar ${formatPrice(payTotal)} con Bold`}
        </button>
        <p className="text-xs text-neutral-500">Serás redirigido a Bold para completar el pago de forma segura.</p>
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
        {discount > 0 && (
          <>
            <p className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-sm"><span>Subtotal</span><span>{formatPrice(sub)}</span></p>
            <p className="flex justify-between py-1 text-sm text-emerald-700"><span>Descuento {applied?.porcentaje}%</span><span>-{formatPrice(discount)}</span></p>
          </>
        )}
        <p className={`flex justify-between pt-4 font-semibold ${discount > 0 ? "" : "mt-4 border-t border-neutral-200"}`}>
          <span>Total</span>
          <span>{formatPrice(payTotal)}</span>
        </p>
      </section>
    </main>
  );
}
