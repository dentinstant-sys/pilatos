import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { TopBar } from "@/components/TopBar";
import { CartDrawer } from "@/components/CartDrawer";
import { CartHydrator } from "@/components/CartHydrator";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { products } from "@/lib/products";
import { Mulish } from "next/font/google";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tienda | Prueba técnica",
  description: "Tienda online con catálogo, filtros y carrito.",
};

// Recomendaciones del widget "Tal vez te guste": los productos con más descuento
const picks = [...products]
  .filter((p) => p.available && p.images[0])
  .sort((a, b) => b.discount - a.discount)
  .slice(0, 4)
  .map((p) => ({ slug: p.slug, name: p.name, brand: p.brand, price: p.price, listPrice: p.listPrice, image: p.images[0] }));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${mulish.className} min-h-screen bg-white text-neutral-900 antialiased`}>
        <CartHydrator />
        <TopBar />
        <Header />
        {children}
        <CartDrawer />
        <FloatingWidgets picks={picks} />
        <footer className="mt-16 border-t border-neutral-200 py-8 text-center text-xs text-neutral-500">
          Proyecto de prueba técnica · Catálogo de ejemplo
        </footer>
      </body>
    </html>
  );
}
