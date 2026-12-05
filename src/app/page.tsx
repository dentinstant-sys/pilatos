import { getAllProducts } from "@/lib/products";
import { home } from "@/lib/home";
import { ProductCard } from "@/components/ProductCard";
import {
  Categorias,
  Cinta,
  Departamentos,
  Descuento,
  Devolucion,
  Hero,
  Marcas,
  Promesas,
  SectionTitle,
  SeoText,
} from "@/components/home/HomeSections";
import styles from "@/components/home/Home.module.css";

export const revalidate = 60;

// Orden de bloques igual al de la home de pilatos.com: cinta de rastreo, banner principal, marcas exclusivas,
// Hombre/Mujer, categorías, productos, promesas, marcas destacadas, cambios y devoluciones, texto SEO
export default async function Home() {
  const featured = [...(await getAllProducts())].sort((a, b) => b.discount - a.discount).slice(0, 8);

  return (
    <main>
      <Cinta slot={home.cinta} />
      <Hero slot={home.hero} />
      <Descuento slot={home.descuento} />
      <Departamentos slot={home.departamentos} />
      <Categorias slot={home.categorias} />

      <SectionTitle>{home.tituloLooks}</SectionTitle>
      <div className={styles.shelf}>
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Promesas items={home.promesas} />

      <SectionTitle>{home.tituloMarcas}</SectionTitle>
      <Marcas slot={home.marcas} />
      <Devolucion slot={home.devolucion} />
      <SeoText h1={home.h1} text={home.seo} />
    </main>
  );
}
