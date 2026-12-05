"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { formatPrice } from "@/lib/format";
import { IMAGES_UNOPTIMIZED } from "@/lib/images";
import styles from "./SearchBox.module.css";

type Hit = { slug: string; name: string; brand: string; price: number; listPrice: number; image: string | null };
type Result = { total: number; items: Hit[] };

export function SearchBox() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<{ q: string; data: Result } | null>(null);

  const term = q.trim();
  const active = term.length >= 2;

  // Búsqueda con debounce; ignora respuestas de consultas anteriores
  useEffect(() => {
    if (!active) return;
    const ctrl = new AbortController();
    const id = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        if (res.ok) setResult({ q: term, data: await res.json() });
      } catch {
        /* cancelada o sin red */
      }
    }, 200);
    return () => {
      clearTimeout(id);
      ctrl.abort();
    };
  }, [term, active]);

  // Cierra al hacer clic fuera o con Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!term) return;
    setOpen(false);
    router.push(`/productos?q=${encodeURIComponent(term)}`);
  };

  const data = active && result?.q === term ? result.data : null;

  return (
    <div className={styles.root} ref={rootRef}>
      <form className={styles.form} onSubmit={submit} role="search">
        <input
          type="search"
          name="q"
          className={styles.input}
          placeholder="Buscar"
          aria-label="Buscar productos"
          autoComplete="off"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
        />
        <button type="submit" className={styles.button} aria-label="Buscar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {open && active && data && (
        <div className={styles.panel}>
          {data.items.length === 0 ? (
            <p className={styles.empty}>No encontramos resultados para “{term}”.</p>
          ) : (
            <>
              <h2 className={styles.heading}>Productos ({data.total})</h2>
              <ul className={styles.grid}>
                {data.items.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/producto/${p.slug}`} className={styles.item} onClick={() => setOpen(false)}>
                      <div className={styles.imageWrap}>
                        {p.image && (
                          <Image src={p.image} alt={p.name} fill sizes="200px" className={styles.image} unoptimized={IMAGES_UNOPTIMIZED} />
                        )}
                      </div>
                      <div className={styles.brand}>{p.brand}</div>
                      <p className={styles.name}>{p.name}</p>
                      <div className={styles.prices}>
                        {p.listPrice > p.price && <span className={styles.oldPrice}>{formatPrice(p.listPrice)}</span>}
                        <span className={`${styles.price} ${p.listPrice > p.price ? styles.salePrice : ""}`}>{formatPrice(p.price)}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              {data.total > data.items.length && (
                <Link href={`/productos?q=${encodeURIComponent(term)}`} className={styles.all} onClick={() => setOpen(false)}>
                  Ver los {data.total} resultados
                </Link>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
