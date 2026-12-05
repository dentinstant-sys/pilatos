import type { Metadata } from "next";
import Link from "next/link";
import { InfoShell } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Preguntas frecuentes | Tienda" };

// Respuestas redactadas para esta maqueta a partir de las páginas informativas; no son texto oficial de Pilatos.
const FAQ: { section: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    section: "Cambios y devoluciones",
    items: [
      { q: "¿Dónde puedo hacer un cambio o devolución?", a: <>Los cambios y devoluciones están sujetos a disponibilidad de inventario y pueden realizarse en las tiendas físicas. Consulta el detalle en <Link href="/cambios-devoluciones" className="underline">Cambios y devoluciones</Link>.</> },
      { q: "¿Puedo hacerlo desde casa?", a: <>Sí, puedes gestionarlo en línea. Mira el paso a paso en <Link href="/reversso" className="underline">Cómo hacer tus cambios y devoluciones</Link>.</> },
      { q: "¿Una compra hecha en tienda física se cambia en línea?", a: "No. Los cambios de compras hechas en tiendas físicas no pueden hacerse por las líneas de la tienda online." },
    ],
  },
  {
    section: "Envíos y entregas",
    items: [
      { q: "¿Cómo sé dónde está mi pedido?", a: <>Ingresa tu número de pedido o tu cédula en <Link href="/rastrea-guia" className="underline">Rastrea tu pedido</Link>.</> },
      { q: "Mi pedido llegó incompleto, ¿qué hago?", a: <>Si tu pedido tiene varios artículos puede dividirse y llegar por separado. Si aun así falta algo, escríbenos por el <Link href="/pqr" className="underline">formulario PQR</Link>.</> },
    ],
  },
  {
    section: "Pagos",
    items: [
      { q: "¿Qué medios de pago aceptan?", a: <>Ofrecemos varias opciones de pago seguro. Consúltalas en <Link href="/medios-de-pago" className="underline">Medios de pago</Link>.</> },
      { q: "Tuve un problema con mi pago", a: <>Cuéntanos tu caso por el <Link href="/pqr" className="underline">formulario PQR</Link> eligiendo el motivo “Novedades con el pago”.</> },
    ],
  },
  {
    section: "Mi cuenta",
    items: [
      { q: "¿Cómo accedo a mi cuenta?", a: <>Desde <Link href="/account" className="underline">Mi cuenta</Link> puedes iniciar sesión con tu correo y contraseña.</> },
      { q: "¿Cómo se manejan mis datos personales?", a: <>Lee nuestras <Link href="/politicas" className="underline">políticas de privacidad</Link> y la <Link href="/politicas-de-cookies" className="underline">política de cookies</Link>.</> },
    ],
  },
  {
    section: "Compra en línea",
    items: [
      { q: "¿Cómo elijo mi talla?", a: <>Usa la <Link href="/guia-de-tallas" className="underline">guía de tallas</Link> y revisa las medidas de cada prenda.</> },
      { q: "¿Cómo hago mi pedido?", a: "Agrega los productos al carrito, completa tus datos de envío y paga en línea. Recibirás la confirmación en tu correo." },
      { q: "¿Con quién hablo si tengo otra duda?", a: "Escríbenos por WhatsApp al +57 321 528 2745, llama al (604) 607 36 93 (lunes a viernes 8:00 a.m. - 6:00 p.m., sábados 9:00 a.m. - 12:00 m.) o usa el formulario PQR." },
    ],
  },
];

export default function PreguntasFrecuentesPage() {
  return (
    <InfoShell title="Preguntas frecuentes">
      <div className="space-y-8">
        {FAQ.map((g) => (
          <section key={g.section}>
            <h2 className="mb-2 text-base font-bold uppercase tracking-wide text-black">{g.section}</h2>
            <div className="divide-y divide-neutral-200 border-y border-neutral-200">
              {g.items.map((i) => (
                <details key={i.q} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">
                    {i.q}
                    <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-neutral-700">{i.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </InfoShell>
  );
}
