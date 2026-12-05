import type { Metadata } from "next";
import { InfoShell } from "@/components/InfoPage";
import { PqrForm } from "./PqrForm";

export const metadata: Metadata = { title: "Formulario PQR | Tienda" };

export default function PqrPage() {
  return (
    <InfoShell title="Formulario PQR">
      <PqrForm />
    </InfoShell>
  );
}
