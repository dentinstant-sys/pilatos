"use client";

import { useState } from "react";
import { DemoNotice, buttonClass, fieldClass } from "@/components/InfoPage";

const REASONS = [
  "Dónde está mi pedido/Información de entrega",
  "Pedido incompleto",
  "Me notificaron producto agotado",
  "Garantía",
  "Cambio/Devolución del producto",
  "Cancelar mi pedido",
  "Inconvenientes con la transportadora",
  "Retracto de compra",
  "Solicitud vale de recompra",
  "Información vale de recompra/anulación de crédito/devolución de dinero",
  "Información tiendas físicas",
  "Habeas data",
  "Novedades con el pago",
  "Fraude",
  "Cambio de dirección",
  "Error en descuento",
  "Cobro envío incorrecto",
];
const BRANDS = ["Kipling", "Superdry", "Diesel", "Girbaud", "Replay", "Otra"];
const TYPES = ["Queja", "Reclamo", "Petición", "Felicitaciones"];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
    </label>
  );
}

export function PqrForm() {
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return <DemoNotice>¡Gracias! Recibimos tu solicitud (demostración: el formulario no envía información a ningún servidor).</DemoNotice>;
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (f.get("email") !== f.get("email2")) {
          alert("Los correos no coinciden.");
          return;
        }
        setSent(true);
      }}
    >
      <Field label="Motivo del contacto">
        <select required value={reason} onChange={(e) => setReason(e.target.value)} className={fieldClass}>
          <option value="">Selecciona una opción</option>
          {REASONS.map((r) => <option key={r}>{r}</option>)}
        </select>
      </Field>
      {reason === "Garantía" && (
        <Field label="Marca">
          <select required className={fieldClass}>
            <option value="">Selecciona una marca</option>
            {BRANDS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
      )}

      <fieldset className="space-y-3">
        <legend className="mb-2 font-bold">Cuenta</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nombre"><input required placeholder="Ingresa tu nombre" className={fieldClass} /></Field>
          <Field label="Apellidos"><input required placeholder="Ingresa tus apellidos" className={fieldClass} /></Field>
        </div>
        <Field label="Número de documento"><input required inputMode="numeric" placeholder="Ingresa tu número de documento" className={fieldClass} /></Field>
        <Field label="Correo electrónico"><input required type="email" name="email" placeholder="Ingresa tu correo electrónico" className={fieldClass} /></Field>
        <Field label="Confirma nuevamente tu correo electrónico"><input required type="email" name="email2" placeholder="Ingresa tu correo electrónico" className={fieldClass} /></Field>
        <Field label="Número telefónico"><input required type="tel" placeholder="Ingresa tu número telefónico" className={fieldClass} /></Field>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-2 font-bold">Información del pedido</legend>
        <Field label="Método de compra">
          <select required className={fieldClass}>
            <option value="">Selecciona una opción</option>
            <option>Sitio web</option>
            <option>Tienda física</option>
          </select>
        </Field>
        <Field label="Número de pedido"><input placeholder="Ingresa el número de pedido" className={fieldClass} /></Field>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-2 font-bold">Solicitud</legend>
        <Field label="Tipo de solicitud">
          <select required className={fieldClass}>
            <option value="">Selecciona una opción</option>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Mensaje"><textarea required rows={5} placeholder="Ingresa tu mensaje" className={fieldClass} /></Field>
        <Field label="¿Desea adjuntar algún archivo? (formatos doc, jpg o pdf)">
          <input type="file" accept=".doc,.docx,.jpg,.jpeg,.pdf" className="block text-xs" />
        </Field>
      </fieldset>

      <label className="flex items-start gap-2 text-xs">
        <input required type="checkbox" className="mt-0.5" />
        <span>Autorizo el tratamiento de mis datos de acuerdo con la Política de tratamiento de datos personales.</span>
      </label>
      <label className="flex items-start gap-2 text-xs">
        <input type="checkbox" className="mt-0.5" />
        <span>Autorizo voluntariamente recibir información general de Estudio de Moda por medio de: correo electrónico – celular.</span>
      </label>

      <button className={buttonClass}>Enviar</button>
    </form>
  );
}
