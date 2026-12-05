"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./TopBar.module.css";

const SLIDES = [
  { text: "¿Primera vez con Addi? Paga tu compra Pilatos en 3 cuotas al 0% de interés.", href: "/productos" },
  { text: "Llegaron los BLACK DAYS 🖤 Hasta 70% OFF en tus marcas favoritas en Pilatos.", href: "/productos?orden=descuento" },
];
const INTERVAL_MS = 5000;

export function TopBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d: number) => setIndex((i) => (i + d + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      className={styles.topBar}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button type="button" className={styles.arrow} aria-label="Anterior" onClick={() => go(-1)}>‹</button>
      <div className={styles.viewport}>
        <div className={styles.slider} style={{ transform: `translateX(-${index * 100}%)` }}>
          {SLIDES.map((s, i) => (
            <div key={i} className={styles.slide} aria-hidden={i !== index}>
              <span className={styles.text}>{s.text}</span>
              <Link href={s.href} className={styles.cta} tabIndex={i === index ? 0 : -1}>Aquí</Link>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className={styles.arrow} aria-label="Siguiente" onClick={() => go(1)}>›</button>
    </div>
  );
}
