import Link from "next/link";
import type { Block } from "@/content/paginas";

// Contenedor común de las páginas informativas (estilo del sitio original: título en mayúsculas, texto sobrio)
export function InfoShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Ruta" className="mb-6 text-xs text-neutral-500">
        <Link href="/" className="hover:underline">Home</Link> / <span>{title}</span>
      </nav>
      <h1 className="mb-8 text-2xl font-extrabold uppercase tracking-wide text-black md:text-3xl">{title}</h1>
      <div className="space-y-4 text-sm leading-relaxed text-neutral-800">{children}</div>
    </main>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === "li") {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].t === "li") items.push((blocks[i++] as { text: string }).text);
      i--;
      out.push(
        <ul key={i} className="list-disc space-y-1 pl-6">
          {items.map((t, k) => <li key={k}>{t}</li>)}
        </ul>,
      );
    } else if (b.t === "h") {
      out.push(<h2 key={i} className="pt-4 text-base font-bold uppercase tracking-wide text-black">{b.text}</h2>);
    } else if (b.t === "table") {
      out.push(
        <div key={i} className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className="border-b border-neutral-200">
                  {r.map((c, ci) => <td key={ci} className={`px-3 py-2 ${ri === 0 ? "font-bold" : ""}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    } else {
      out.push(<p key={i}>{b.text}</p>);
    }
  }
  return <>{out}</>;
}

// Aviso de que el formulario es solo una maqueta
export function DemoNotice({ children }: { children: React.ReactNode }) {
  return <p role="status" className="rounded border border-neutral-300 bg-neutral-50 p-3 text-xs text-neutral-700">{children}</p>;
}

export const fieldClass = "w-full rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black";
export const buttonClass = "bg-black px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-85";
