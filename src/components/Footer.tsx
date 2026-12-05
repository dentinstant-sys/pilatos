import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";
import styles from "./Footer.module.css";

type NavLink = { label: string; href: string; external?: boolean };

const HELP: NavLink[] = [
  { label: "Mi cuenta", href: "/account" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Garantía de productos", href: "/politicas" },
  { label: "Cambios y devoluciones", href: "/cambios-devoluciones" },
  { label: "Cambios en línea", href: "https://pilatos.reversso.com/", external: true },
  { label: "Cómo hacer tus cambios y devoluciones", href: "/reversso" },
  { label: "Guía de tallas", href: "/guia-de-tallas" },
  { label: "Rastrea tu pedido", href: "/rastrea-guia" },
];
const LEGAL: NavLink[] = [
  { label: "Línea Ética", href: "/linea-etica" },
  { label: "Términos y condiciones", href: "/terminos-condiciones" },
  { label: "Políticas de privacidad", href: "/politicas" },
  { label: "Promociones vigentes", href: "/promociones-vigentes" },
  { label: "Medios de pago", href: "/medios-de-pago" },
  { label: "Políticas de cookies", href: "/politicas-de-cookies" },
  { label: "Notificaciones judiciales", href: "/notificaciones-judiciales" },
];
const ABOUT: NavLink[] = [
  { label: "Acerca de Pilatos", href: "/sobre-pilatos" },
  { label: "Trabaja con nosotros", href: "https://www.magneto365.com/co/empresas/estudio-moda/empleos", external: true },
  { label: "Collabs", href: "/collabs" },
];
const WA = "https://api.whatsapp.com/send?phone=573215282745";

function FooterLink({ link }: { link: NavLink }) {
  return (
    <li>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
      ) : (
        <Link href={link.href}>{link.label}</Link>
      )}
    </li>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <section className={styles.card} aria-labelledby="nl-title">
        <h2 id="nl-title" className={styles.title}>SUSCRÍBETE</h2>
        <p className={styles.desc}>
          y recibe <strong>10% dto.</strong> en tu primera compra
        </p>
        <NewsletterForm />
      </section>

      <div className={styles.black}>
        <div className={styles.columns}>
          <div>
            <h3 className={styles.colTitle}>
              <a href={WA}>CONTÁCTANOS</a>
            </h3>
            <p className={styles.line}><Link href="/pqr">Ingresar PQR</Link></p>
            <p className={styles.line}><a href="tel:+576046073693">Teléfono: (604) 607 36 93</a></p>
            <p className={styles.line}><a href={WA}>WhatsApp: +57 321 528 2745</a></p>
            <p className={styles.line}>Estudio de Moda S.A.S.</p>
            <p className={styles.line}>NIT 890.926.803-1</p>
            <p className={styles.line}>Horarios: Lunes a viernes 8:00a.m. - 6:00p.m.</p>
            <p className={styles.line}>sábados 9:00a.m. - 12:00m</p>
            <Link href="/localizador-tiendas" className={styles.locator}>
              <span className={styles.locatorIcon} aria-hidden="true" />
              Localizador de Tiendas
            </Link>
          </div>

          <div>
            <h3 className={styles.colTitle}>Ayuda</h3>
            <ul className={styles.list}>
              {HELP.map((l) => <FooterLink key={l.label} link={l} />)}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Información Legal</h3>
            <ul className={styles.list}>
              {LEGAL.map((l) => <FooterLink key={l.label} link={l} />)}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Nosotros</h3>
            <ul className={styles.list}>
              {ABOUT.map((l) => <FooterLink key={l.label} link={l} />)}
            </ul>
            <a href="https://www.sic.gov.co/" aria-label="Superintendencia de Industria y Comercio">
              <Image src="/images/logo-sic.png" alt="SIC" width={205} height={44} className={styles.sic} unoptimized />
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>Pilatos 2023 © Todos los derechos reservados | Empowered By</p>
          <Image src="/images/empowered-by.jpg" alt="Empowered by" width={615} height={57} className={styles.powered} unoptimized />
        </div>
      </div>
    </footer>
  );
}
