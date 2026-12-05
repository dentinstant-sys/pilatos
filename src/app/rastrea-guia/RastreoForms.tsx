"use client";

import { useState } from "react";
import { DemoNotice, buttonClass, fieldClass } from "@/components/InfoPage";

export function RastreoForms() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="space-y-3 border border-neutral-200 p-5">
        <h2 className="text-base font-bold">🪪 Consulta tus pedidos por cédula</h2>
        <p>Ingresa tu número de cédula para ver todos tus pedidos de los últimos 6 meses.</p>
        <label className="block">
          <span className="mb-1 block font-medium">Número de cédula</span>
          <input required inputMode="numeric" placeholder="Ej: 1152217806" className={fieldClass} />
        </label>
        <button className={buttonClass}>Buscar mis pedidos</button>
      </form>

      <form onSubmit={submit} className="space-y-3 border border-neutral-200 p-5">
        <h2 className="text-base font-bold">📦 Consulta el estado de tu pedido</h2>
        <p>Ingresa tu número de pedido para conocer el estado de tu envío.</p>
        <label className="block">
          <span className="mb-1 block font-medium">Número de orden</span>
          <input required placeholder="Ej: 1579410989029 o SLR-..." className={fieldClass} />
        </label>
        <button className={buttonClass}>Consultar pedido</button>
      </form>

      <p className="text-xs text-neutral-600">
        🔒 Ten en cuenta que, si tu pedido tiene varios artículos, este se puede dividir y llegar por separado.
      </p>
      {sent && <DemoNotice>Esta tienda es una demostración: el seguimiento de pedidos no está conectado a ningún servicio de envíos.</DemoNotice>}
    </div>
  );
}
