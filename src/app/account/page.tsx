import type { Metadata } from "next";
import { InfoShell } from "@/components/InfoPage";
import { AccountForm } from "./AccountForm";

export const metadata: Metadata = { title: "Mi cuenta | Tienda" };

export default function AccountPage() {
  return (
    <InfoShell title="Mi cuenta">
      <AccountForm />
    </InfoShell>
  );
}
