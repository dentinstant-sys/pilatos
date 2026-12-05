"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { IMAGES_UNOPTIMIZED } from "@/lib/images";
import { compareSizes } from "@/lib/filters";
import { useCart } from "@/store/cart-store";
import styles from "./ProductCard.module.css";

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const sizesRef = useRef<HTMLDivElement>(null);
  const [main, hover] = product.images;

  const [color, setColor] = useState<string | null>(product.colors[0] ?? null);

  const skusOfColor = product.skus.filter((s) => !color || s.color === color);
  const sizeMap = new Map<string, boolean>();
  for (const s of skusOfColor) if (s.size) sizeMap.set(s.size, (sizeMap.get(s.size) ?? false) || s.available);
  const sizes = [...sizeMap].sort(([a], [b]) => compareSizes(a, b));

  // Talla elegida: la primera disponible por defecto (como en el sitio original)
  const [picked, setPicked] = useState<string | null>(null);
  const size = picked && sizeMap.get(picked) ? picked : (sizes.find(([, ok]) => ok)?.[0] ?? null);
  const sku = sizes.length
    ? skusOfColor.find((s) => s.available && s.size === size)
    : skusOfColor.find((s) => s.available);

  const handleAdd = () => {
    if (!sku) return;
    add({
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
    });
  };

  const scrollSizes = (dir: number) => sizesRef.current?.scrollBy({ left: dir * 100 });
  const href = `/producto/${product.slug}`;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {product.discount > 0 && (
          <span className={styles.savings} aria-label={`Descuento de ${product.discount}%`}>
            <span className={styles.savingsShort}>{product.discount}%</span>
            <span className={styles.savingsLong}>-{product.discount} %Off</span>
          </span>
        )}
        <Link href={href} className={styles.imageLink} aria-label={product.name}>
          {main && (
            <Image
              src={main}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 22vw, 50vw"
              unoptimized={IMAGES_UNOPTIMIZED}
              className={styles.image}
            />
          )}
          {hover && (
            <Image
              src={hover}
              alt=""
              fill
              sizes="(min-width: 1024px) 22vw, 50vw"
              unoptimized={IMAGES_UNOPTIMIZED}
              className={`${styles.image} ${styles.hoverImage}`}
            />
          )}
        </Link>
      </div>

      <div className={styles.info}>
        <div className={styles.brand}>{product.brand}</div>
        <h3 className={styles.name}>
          <Link href={href} className={styles.nameLink}>{product.name}</Link>
        </h3>
        <div className={styles.prices}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          {product.discount > 0 && <span className={styles.listPrice}>{formatPrice(product.listPrice)}</span>}
        </div>
      </div>

      {product.available && (
        <div className={styles.quick}>
          {product.colors.length > 0 && (
            <div className={styles.colors}>
              {product.colors.slice(0, 5).map((c, i) => (
                <button
                  key={c}
                  type="button"
                  className={styles.color}
                  aria-label={`Color ${c}`}
                  aria-pressed={c === color}
                  onClick={() => {
                    setColor(c);
                    setPicked(null);
                  }}
                >
                  {(product.images[i] ?? main) && (
                    <Image
                      src={product.images[i] ?? main}
                      alt=""
                      width={56}
                      height={56}
                      unoptimized={IMAGES_UNOPTIMIZED}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
          {sizes.length > 0 && (
            <div className={styles.sizesRow}>
              <button type="button" className={styles.arrow} aria-label="Tallas anteriores" onClick={() => scrollSizes(-1)}>‹</button>
              <div className={styles.sizes} ref={sizesRef}>
                {sizes.map(([s, ok]) => (
                  <button
                    key={s}
                    type="button"
                    className={styles.size}
                    disabled={!ok}
                    aria-pressed={s === size}
                    onClick={() => setPicked(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.arrow} aria-label="Tallas siguientes" onClick={() => scrollSizes(1)}>›</button>
            </div>
          )}
          <button type="button" className={styles.add} disabled={!sku} onClick={handleAdd}>
            Agregar al carrito
          </button>
        </div>
      )}
    </article>
  );
}
