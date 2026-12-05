import type { Metadata } from "next";
import { InfoShell } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Localizador de tiendas | Tienda" };

export default function LocalizadorPage() {
  return (
    <InfoShell title="Localizador de tiendas">
      <p>Para conocer la tienda física más cercana a ti, comunícate con nosotros:</p>
      <ul className="space-y-2">
        <li>Teléfono: <a href="tel:+576046073693" className="underline">(604) 607 36 93</a></li>
        <li>WhatsApp: <a href="https://api.whatsapp.com/send?phone=573215282745" className="underline">+57 321 528 2745</a></li>
        <li>Horarios: lunes a viernes 8:00 a.m. - 6:00 p.m., sábados 9:00 a.m. - 12:00 m.</li>
      </ul>
      <p className="text-xs text-neutral-500">Estudio de Moda S.A.S. · NIT 890.926.803-1</p>
    </InfoShell>
  );
}
