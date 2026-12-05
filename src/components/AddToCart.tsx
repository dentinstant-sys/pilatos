"use client";

import { useState } from "react";
import { useCart } from "@/store/cart-store";
import type { Product } from "@/lib/types";
import { compareSizes } from "@/lib/filters";

const LOW_STOCK = 5;

export function AddToCart({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [color, setColor] = useState<string | null>(product.colors[0] ?? null);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [guide, setGuide] = useState(false);
  const [warn, setWarn] = useState(false);

  const skusOfColor = product.skus.filter((s) => !color || s.color === color);
  const sizeOptions = new Map<string, boolean>();
  for (const s of skusOfColor) {
    if (s.size) sizeOptions.set(s.size, (sizeOptions.get(s.size) ?? false) || s.available);
  }
  const sizes = [...sizeOptions].sort(([a], [b]) => compareSizes(a, b));
  const needsSize = sizes.length > 0;

  const sku = needsSize ? skusOfColor.find((s) => s.available && s.size === size) : skusOfColor.find((s) => s.available);
  const stock = sku?.stock ?? 0;
  const maxQty = Math.max(1, Math.min(stock || 1, 10));

  const pickColor = (c: string) => {
    setColor(c);
    setSize(null);
    setQty(1);
  };

  const handleAdd = () => {
    if (!sku) {
      setWarn(true);
      return;
    }
    add(
      {
        skuId: sku.id,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        image: product.images[0] ?? "",
        size: sku.size,
        color: sku.color,
        price: sku.price,
        maxStock: sku.stock,
      },
      Math.min(qty, maxQty),
    );
    setWarn(false);
  };

  return (
    <div className="space-y-5">
      {product.colors.length > 0 && (
        <div>
          <p className="mb-2 text-[13px] font-semibold">
            Color: <span className="font-normal">{color}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pickColor(c)}
                aria-pressed={c === color}
                className={`h-[42px] min-w-[52px] border px-3 text-[11px] font-bold uppercase ${c === color ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {needsSize && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[13px] font-semibold">Talla{size ? <span className="font-normal">: {size}</span> : ""}</p>
            <button type="button" onClick={() => setGuide((g) => !g)} className="text-xs underline">
              ¿Cuál es mi talla?
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map(([s, available]) => (
              <button
                key={s}
                type="button"
                disabled={!available}
                onClick={() => {
                  setSize(s);
                  setWarn(false);
                  setQty(1);
                }}
                aria-pressed={s === size}
                className={`h-[42px] min-w-14 border px-2 text-[11px] font-bold disabled:cursor-not-allowed disabled:text-neutral-300 disabled:line-through ${
                  s === size ? "border-black bg-black text-white" : "border-neutral-300 enabled:hover:border-black"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {guide && (
            <p className="mt-3 bg-neutral-100 p-3 text-xs leading-relaxed text-neutral-700">
              Mide tu pie (o la prenda que mejor te queda) sobre una superficie plana y compara con las tallas disponibles. Si estás entre
              dos tallas, elige la mayor.
            </p>
          )}
          {warn && !size && <p className="mt-2 text-xs font-semibold text-red-600">Seleccionar talla</p>}
        </div>
      )}

      <div className="flex items-center gap-3">
        <label htmlFor="qty" className="text-[13px] font-semibold">Cantidad</label>
        <select
          id="qty"
          value={Math.min(qty, maxQty)}
          onChange={(e) => setQty(Number(e.target.value))}
          className="h-10 border border-neutral-300 bg-white px-3 text-sm"
        >
          {Array.from({ length: maxQty }, (_, k) => k + 1).map((q) => (
            <option key={q} value={q}>{q}</option>
          ))}
        </select>
      </div>

      {sku && stock > 0 && stock <= LOW_STOCK && (
        <p className="text-[13px] font-semibold text-red-600">
          ¡Últimas {stock} {stock === 1 ? "unidad disponible" : "unidades disponibles"}!
        </p>
      )}

      <button
        type="button"
        onClick={handleAdd}
        disabled={needsSize ? false : !sku}
        className="h-12 w-full bg-black px-6 text-[13px] font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {!needsSize && !sku ? "No disponible" : "Agregar al carrito"}
      </button>
    </div>
  );
}
