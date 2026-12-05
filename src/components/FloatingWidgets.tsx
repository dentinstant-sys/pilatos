"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import styles from "./FloatingWidgets.module.css";

export type Pick = { slug: string; name: string; brand: string; price: number; listPrice: number; image: string | null };

const FAQ: { q: string; a: string }[] = [
  { q: "Envíos", a: "Hacemos envíos a todo el país. El costo y el tiempo se calculan en el carrito." },
  { q: "Cambios y devoluciones", a: "Puedes solicitar cambios dentro de los 30 días posteriores a la compra, con el producto sin uso y con etiquetas." },
  { q: "Medios de pago", a: "Aceptamos tarjetas, PSE y pago en cuotas con Addi." },
];

// Chat de ayuda (preguntas frecuentes), pestaña de descuento y recomendaciones "Tal vez te guste"
export function FloatingWidgets({ picks }: { picks: Pick[] }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [maybeOpen, setMaybeOpen] = useState(false);
  const [maybeHidden, setMaybeHidden] = useState(false);
  const [tabClosed, setTabClosed] = useState(false);
  const [log, setLog] = useState<{ me: boolean; text: string }[]>([
    { me: false, text: "¡Hola! Soy el asistente de Pilatos. ¿Sobre qué quieres saber?" },
  ]);

  const dismissMaybe = () => {
    setMaybeHidden(true);
    setMaybeOpen(false);
  };

  return (
    <>
      <div className={`${styles.tab} ${tabClosed ? styles.tabClosed : ""}`}>
        <button type="button" className={styles.tabLabel} onClick={() => setTabClosed(false)}>10% OFF</button>
        <button
          type="button"
          className={styles.tabToggle}
          aria-label={tabClosed ? "Mostrar descuento" : "Ocultar descuento"}
          onClick={() => setTabClosed((c) => !c)}
        >
          {tabClosed ? "‹" : "›"}
        </button>
      </div>

      {!maybeHidden && (
        <div className={styles.maybe}>
          <button type="button" className={styles.maybeClose} aria-label="Cerrar" onClick={dismissMaybe}>×</button>
          <button type="button" className={styles.maybeBtn} onClick={() => setMaybeOpen((o) => !o)}>
            Tal vez te guste
          </button>
        </div>
      )}

      {maybeOpen && (
        <div className={`${styles.panel} ${styles.maybePanel}`} role="dialog" aria-label="Tal vez te guste">
          <div className={styles.panelHead}>
            Tal vez te guste
            <button type="button" className={styles.panelClose} aria-label="Cerrar" onClick={() => setMaybeOpen(false)}>×</button>
          </div>
          <div className={styles.panelBody}>
            <ul className={styles.list}>
              {picks.map((p) => (
                <li key={p.slug}>
                  <Link href={`/producto/${p.slug}`} className={styles.item} onClick={() => setMaybeOpen(false)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span />}
                    <span>
                      <span className={styles.itemBrand}>{p.brand}</span>
                      <p className={styles.itemName}>{p.name}</p>
                      <span className={styles.itemPrices}>
                        <strong>{formatPrice(p.price)}</strong>
                        {p.listPrice > p.price && <span className={styles.itemOld}>{formatPrice(p.listPrice)}</span>}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {chatOpen && (
        <div className={`${styles.panel} ${styles.chatPanel}`} role="dialog" aria-label="Chat de ayuda">
          <div className={styles.panelHead}>
            Chat de ayuda
            <button type="button" className={styles.panelClose} aria-label="Cerrar chat" onClick={() => setChatOpen(false)}>×</button>
          </div>
          <div className={styles.panelBody}>
            {log.map((m, i) => (
              <p key={i} className={`${styles.bubble} ${m.me ? styles.bubbleMe : ""}`}>{m.text}</p>
            ))}
            <div className={styles.faq}>
              {FAQ.map((f) => (
                <button
                  key={f.q}
                  type="button"
                  onClick={() => setLog((l) => [...l, { me: true, text: f.q }, { me: false, text: f.a }])}
                >
                  {f.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button type="button" className={styles.chat} aria-label="Abrir chat de ayuda" aria-expanded={chatOpen} onClick={() => setChatOpen((o) => !o)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5h16v11H9l-5 4z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      </button>
    </>
  );
}
