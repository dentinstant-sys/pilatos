"use client";

import { useCart } from "@/store/cart-store";
import { countItems } from "@/lib/cart";
import styles from "./CartButton.module.css";

export function CartButton() {
  const open = useCart((s) => s.open);
  const count = useCart((s) => countItems(s.items));

  return (
    <button type="button" onClick={open} aria-label={`Abrir carrito (${count} productos)`} className={styles.button}>
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </button>
  );
}
