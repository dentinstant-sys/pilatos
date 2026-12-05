import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProduct, getAllProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { AddToCart } from "@/components/AddToCart";
import { ProductGallery } from "@/components/ProductGallery";
import { ClampText } from "@/components/ClampText";
import { ProductCard } from "@/components/ProductCard";

export const revalidate = 60;
// Los productos nuevos del admin no están aquí: se generan la primera vez que alguien los visita
export const generateStaticParams = async () => (await getAllProducts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = await findProduct((await params).slug);
  return { title: product ? `${product.name} | Pilatos` : "Producto no encontrado" };
}

const FREE_FROM = 400000;

export default async function ProductoPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await findProduct((await params).slug);
  if (!product) notFound();

  const all = await getAllProducts();
  const related = all
    .filter((p) => p.id !== product.id && p.category === product.category && p.available)
    .sort((a, b) => Number(b.brand === product.brand) - Number(a.brand === product.brand) || b.discount - a.discount)
    .slice(0, 8);

  const crumbs = [...new Set(product.categoryPath.filter(Boolean))];
  const ref = product.skus[0]?.id ?? product.id;

  return (
    <main className="mx-auto max-w-screen-xl px-4 py-5 text-black">
      <nav aria-label="Ruta de navegación" className="mb-4 text-xs text-neutral-500">
        <Link href="/" className="hover:underline">Inicio</Link>
        {crumbs.map((c) => (
          <span key={c}>
            {" / "}
            <Link href={`/productos?categoria=${encodeURIComponent(c)}`} className="hover:underline">{c}</Link>
          </span>
        ))}
        {" / "}
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-12">
        <ProductGallery images={product.images} name={product.name} />

        <div className="space-y-5 md:sticky md:top-28 md:self-start">
          <div>
            <p className="mb-1 text-base font-semibold uppercase">{product.brand}</p>
            <h1 className="text-xl font-semibold leading-tight">{product.name}</h1>
            <p className="mt-1 text-xs text-neutral-500">Ref: {ref}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {product.discount > 0 && (
              <span className="text-base text-neutral-400 line-through">{formatPrice(product.listPrice)}</span>
            )}
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.discount > 0 && (
              <span className="bg-black px-2 py-1 text-xs font-bold text-white">{product.discount}%</span>
            )}
          </div>

          <AddToCart product={product} />

          <p className="flex items-center gap-2 rounded-[10px] bg-[#eaf0ff] px-3 py-2 text-[13px] font-semibold text-[#00438f]">
            Primeras 3 cuotas sin intereses
          </p>

          <ul className="space-y-2 border-y border-neutral-200 py-4 text-[13px]">
            <li>💳 Múltiples medios de pago</li>
            <li>🚚 Envíos gratis por compras a partir de {formatPrice(FREE_FROM)}</li>
            <li>↩️ Haz tus cambios y devoluciones fácilmente</li>
          </ul>

          {product.description && (
            <section>
              <h2 className="mb-2 text-sm font-bold">Descripción del producto</h2>
              <ClampText text={product.description} />
            </section>
          )}

          <section className="text-[13px]">
            <h2 className="mb-2 text-sm font-bold">Cuidados de la prenda</h2>
            <p className="font-semibold">Limpieza eficiente</p>
            <p className="mb-2 text-neutral-600">Elimina la suciedad con un cepillo suave, seco y limpio.</p>
            <p className="font-semibold">Cuidado esencial</p>
            <p className="text-neutral-600">No usar detergentes, aceites ni blanqueadores. No lavar en lavadora.</p>
          </section>

          <section className="text-[12px] text-neutral-600">
            <h2 className="mb-1 text-sm font-bold text-black">Más detalles</h2>
            <p>Vendido por: Estudio de Moda S.A.S</p>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-center text-xl font-extrabold tracking-wide">¡También te pueden gustar!</h2>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
