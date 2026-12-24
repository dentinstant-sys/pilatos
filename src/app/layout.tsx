import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { TopBar } from "@/components/TopBar";
import { CartDrawer } from "@/components/CartDrawer";
import { CartHydrator } from "@/components/CartHydrator";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { getAllProducts } from "@/lib/products";
import { Mulish } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pilatos",
  description: "Tienda online con catálogo, filtros y carrito.",
};

// Recomendaciones del widget "Tal vez te guste": los productos con más descuento
const getPicks = async () => [...(await getAllProducts())]
  .filter((p) => p.available && p.images[0])
  .sort((a, b) => b.discount - a.discount)
  .slice(0, 4)
  .map((p) => ({ slug: p.slug, name: p.name, brand: p.brand, price: p.price, listPrice: p.listPrice, image: p.images[0] }));

export const revalidate = 60;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const picks = await getPicks();
  return (
    <html lang="es">
      <body className={`${mulish.className} min-h-screen bg-white text-neutral-900 antialiased`}>
        <CartHydrator />
        <TopBar />
        <Header />
        {children}
        <MetaPixel />
        <CartDrawer />
        <FloatingWidgets picks={picks} />
        <Footer />
      </body>
    </html>
  );
}
