/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import type { Banner, Promesa, Slot } from "@/lib/home";
import { HeroSlider } from "./HeroSlider";
import styles from "./Home.module.css";

// Muestra la versión de escritorio y la de móvil de un bloque; si falta una, la otra sirve para ambos tamaños
export function Responsive({ slot, children }: { slot: Slot; children: (items: Banner[]) => ReactNode }) {
  const desk = slot.desktop.length > 0;
  const mob = slot.mobile.length > 0;
  return (
    <>
      {desk && <div className={mob ? styles.onlyDesk : undefined}>{children(slot.desktop)}</div>}
      {mob && <div className={desk ? styles.onlyMob : undefined}>{children(slot.mobile)}</div>}
    </>
  );
}

const Pic = ({ b, eager }: { b: Banner; eager?: boolean }) => (
  <Link href={b.href} className={styles.block}>
    <img src={b.img} alt={b.alt ?? ""} className={styles.img} loading={eager ? "eager" : "lazy"} />
  </Link>
);

export const Cinta = ({ slot }: { slot: Slot }) => <Responsive slot={slot}>{(items) => <Pic b={items[0]} eager />}</Responsive>;

export const Hero = ({ slot }: { slot: Slot }) => <Responsive slot={slot}>{(items) => <HeroSlider items={items} />}</Responsive>;

export const Descuento = ({ slot }: { slot: Slot }) => <Responsive slot={slot}>{(items) => <Pic b={items[0]} />}</Responsive>;

export const Departamentos = ({ slot }: { slot: Slot }) => (
  <Responsive slot={slot}>
    {(items) => (
      <div className={styles.deps}>
        {items.map((b) => (
          <Link key={b.img} href={b.href} className={styles.dep}>
            <img src={b.img} alt={b.alt ?? ""} className={styles.img} loading="lazy" />
          </Link>
        ))}
      </div>
    )}
  </Responsive>
);

export const Categorias = ({ slot }: { slot: Slot }) => (
  <Responsive slot={slot}>
    {(items) => (
      <div className={styles.cats}>
        {items.map((b) => (
          <Link key={b.img} href={b.href} className={styles.cat}>
            <img src={b.img} alt={b.alt ?? ""} className={styles.img} loading="lazy" />
          </Link>
        ))}
      </div>
    )}
  </Responsive>
);

export const SectionTitle = ({ children }: { children: ReactNode }) => <h2 className={styles.title}>{children}</h2>;

export function Promesas({ items }: { items: Promesa[] }) {
  return (
    <div className={styles.promesas}>
      {items.map((p) => (
        <Link key={p.texto} href={p.href} className={styles.promesa}>
          <img src={p.img} alt="" width={40} height={40} />
          <span>{p.texto}</span>
        </Link>
      ))}
    </div>
  );
}

export const Marcas = ({ slot }: { slot: Slot }) => (
  <Responsive slot={slot}>
    {(items) => (
      <div className={styles.marcas}>
        {items.map((b) => (
          <Link key={b.img} href={b.href} className={styles.marca}>
            <img src={b.img} alt={b.alt ?? ""} className={styles.img} loading="lazy" />
          </Link>
        ))}
      </div>
    )}
  </Responsive>
);

export const Devolucion = ({ slot }: { slot: Slot }) => <Responsive slot={slot}>{(items) => <Pic b={items[0]} />}</Responsive>;

export function SeoText({ h1, text }: { h1: string; text: string }) {
  return (
    <section className={styles.seo}>
      <h1>{h1}</h1>
      <p>{text}</p>
    </section>
  );
}
