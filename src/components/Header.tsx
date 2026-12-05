import Image from "next/image";
import Link from "next/link";
import { CartButton } from "./CartButton";
import { SearchBox } from "./SearchBox";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

// Enlaces a las rutas de la tienda (la navegación real de Pilatos usa categorías de VTEX que no están en products.json)
const NAV = [
  { label: "Hombre", href: "/productos?q=hombre" },
  { label: "Mujer", href: "/productos?q=mujer" },
  { label: "Marcas", href: "/productos" },
  { label: "Tenis", href: "/productos?q=tenis" },
  { label: "Black Days", href: "/productos?orden=descuento", image: "/images/logo-blackdays.png" },
  { label: "Jeans", href: "/productos?q=jeans" },
  { label: "New arrivals", href: "/productos" },
];

export function Header() {
  return (
    <header className={styles.headerWrapper}>
      <div className={styles.mainRow}>
        <div className={styles.headerLogoArea}>
          <Link href="/" className={styles.logoLink} aria-label="Pilatos">
            <Image src="/images/logo-pilatos.png" alt="Logo" width={730} height={150} className={styles.logo} preload unoptimized />
          </Link>
        </div>
        <div className={styles.searchArea}>
          <SearchBox />
        </div>
        <div className={styles.headerActionsArea}>
          <button type="button" className={`${styles.iconButton} ${styles.loginIcon}`} aria-label="Entrar" />
          <CartButton />
        </div>
        <MobileMenu items={NAV.map(({ label, href }) => ({ label, href }))} />
      </div>
      <div className={styles.navRow}>
        <div className={styles.menuArea}>
          <nav className={styles.menuWrapper} aria-label="Principal">
            <ul className={styles.menuList}>
              {NAV.map((item) => (
                <li key={item.label} className={styles.menuItem}>
                  <Link href={item.href} className={styles.menuLink}>
                    {item.image ? (
                      <Image src={item.image} alt={item.label} width={472} height={81} className={styles.menuLinkImg} unoptimized />
                    ) : (
                      item.label
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.offersArea}>
          <Link href="/productos?orden=descuento" className={styles.offersButton}>
            Ver aquí ofertas
          </Link>
        </div>
      </div>
    </header>
  );
}
