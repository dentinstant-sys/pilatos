"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Banner } from "@/lib/home";
import styles from "./Home.module.css";

// Banner principal. Con varias imágenes rota cada 6 s y muestra puntos; con una sola es un enlace simple.
export function HeroSlider({ items }: { items: Banner[] }) {
  const [i, setI] = useState(0);
  const n = items.length;

  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [n]);

  if (!n) return null;
  return (
    <div className={styles.hero}>
      <div className={styles.heroTrack} style={{ transform: `translateX(-${i * 100}%)` }}>
        {items.map((b, k) => (
          <Link key={b.img} href={b.href} className={styles.heroSlide} aria-hidden={k !== i} tabIndex={k === i ? 0 : -1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.img} alt={b.alt ?? ""} className={styles.img} fetchPriority={k === 0 ? "high" : "auto"} loading={k === 0 ? "eager" : "lazy"} />
          </Link>
        ))}
      </div>
      {n > 1 && (
        <div className={styles.dots}>
          {items.map((b, k) => (
            <button key={b.img} aria-label={`Banner ${k + 1}`} aria-current={k === i} className={k === i ? styles.dotOn : styles.dot} onClick={() => setI(k)} />
          ))}
        </div>
      )}
    </div>
  );
}
