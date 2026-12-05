import type { Metadata } from "next";
import { InfoShell } from "@/components/InfoPage";
import { RastreoForms } from "./RastreoForms";

export const metadata: Metadata = { title: "Rastrea tu pedido | Tienda" };

export default function RastreaGuiaPage() {
  return (
    <InfoShell title="Rastrea tu pedido">
      <RastreoForms />
    </InfoShell>
  );
}
