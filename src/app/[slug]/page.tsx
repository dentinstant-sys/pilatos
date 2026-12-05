import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES } from "@/content/paginas";
import { Blocks, InfoShell } from "@/components/InfoPage";

// Una sola ruta para todas las páginas de texto (términos, políticas, cookies, etc.): sale de src/content/paginas.ts
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = PAGES[(await params).slug];
  return { title: page ? `${page.title} | Tienda` : "No encontrado" };
}

export default async function InfoRoute({ params }: { params: Promise<{ slug: string }> }) {
  const page = PAGES[(await params).slug];
  if (!page) notFound();

  return (
    <InfoShell title={page.title}>
      <Blocks blocks={page.blocks} />
      {page.truncated && (
        <p className="border-t border-neutral-200 pt-4 text-xs text-neutral-500">
          Se muestra un resumen de las promociones vigentes.
        </p>
      )}
    </InfoShell>
  );
}
