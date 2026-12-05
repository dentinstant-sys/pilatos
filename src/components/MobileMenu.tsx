"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Header.module.css";

type Item = { label: string; href: string };

// Botón hamburguesa + lista de enlaces (solo visibles en móvil; en escritorio la nav va en la segunda fila)
export function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={styles.menuToggle}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 12h16M4 16h16" />}
        </svg>
      </button>
      {open && (
        <nav className={styles.mobileNav} aria-label="Menú móvil">
          <ul>
            {items.map((i) => (
              <li key={i.label}>
                <Link href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
