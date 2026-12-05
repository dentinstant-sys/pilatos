"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ProductGallery.module.css";

const LENS = 170; // diámetro de la lupa en px
const ZOOM = 2.6;

// Galería como la de pilatos.com: miniaturas verticales a la izquierda, imagen grande y lupa al pasar el cursor.
// En móvil se desliza con el dedo y al tocar se abre la imagen ampliada.
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [big, setBig] = useState<{ x: number; y: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const n = images.length;
  const src = images[i] ?? "";

  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, i, go]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const k = Math.round(t.scrollLeft / t.clientWidth);
    if (k !== i) setI(k);
  };

  if (!n) return <div className={styles.empty} />;

  return (
    <div className={styles.root}>
      {n > 1 && (
        <ul className={styles.thumbs} aria-label="Miniaturas">
          {images.map((s, k) => (
            <li key={s}>
              <button
                type="button"
                className={k === i ? styles.thumbOn : styles.thumb}
                onClick={() => setI(k)}
                onMouseEnter={() => setI(k)}
                aria-label={`Ver imagen ${k + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Escritorio: imagen con lupa */}
      <div
        ref={stage}
        className={styles.stage}
        onPointerMove={onMove}
        onPointerLeave={() => setLens(null)}
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        aria-label="Ampliar imagen"
        onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${name} – imagen ${i + 1}`} className={styles.main} fetchPriority="high" draggable={false} />
        {lens && (
          <span
            className={styles.lens}
            style={{
              width: LENS,
              height: LENS,
              left: lens.x - LENS / 2,
              top: lens.y - LENS / 2,
              backgroundImage: `url("${src}")`,
              backgroundSize: `${lens.w * ZOOM}px ${lens.h * ZOOM}px`,
              backgroundPosition: `${-(lens.x * ZOOM - LENS / 2)}px ${-(lens.y * ZOOM - LENS / 2)}px`,
            }}
          />
        )}
        {n > 1 && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Anterior" onClick={(e) => { e.stopPropagation(); go(i - 1); }}>‹</button>
            <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); go(i + 1); }}>›</button>
          </>
        )}
        <span className={styles.hint} aria-hidden>🔍</span>
      </div>

      {/* Móvil: carrusel deslizable */}
      <div className={styles.mobile}>
        <div ref={track} className={styles.track} onScroll={onScroll}>
          {images.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s} src={s} alt={`${name} – imagen ${k + 1}`} loading={k === 0 ? "eager" : "lazy"} onClick={() => setOpen(true)} />
          ))}
        </div>
        {n > 1 && (
          <div className={styles.dots}>
            {images.map((s, k) => (
              <span key={s} className={k === i ? styles.dotOn : styles.dot} />
            ))}
          </div>
        )}
      </div>

      {open && (
        <div className={styles.modal} onClick={() => setOpen(false)}>
          <button type="button" className={styles.close} aria-label="Cerrar" onClick={() => setOpen(false)}>×</button>
          {n > 1 && (
            <>
              <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Anterior" onClick={(e) => { e.stopPropagation(); go(i - 1); setBig(null); }}>‹</button>
              <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); go(i + 1); setBig(null); }}>›</button>
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${name} – imagen ${i + 1}`}
            className={big ? styles.zoomed : styles.full}
            style={big ? { transformOrigin: `${big.x}% ${big.y}%` } : undefined}
            onClick={(e) => {
              e.stopPropagation();
              if (big) return setBig(null);
              const r = e.currentTarget.getBoundingClientRect();
              setBig({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseMove={(e) => {
              if (!big) return;
              const r = e.currentTarget.getBoundingClientRect();
              setBig({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
          />
        </div>
      )}
    </div>
  );
}
