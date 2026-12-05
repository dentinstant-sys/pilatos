"use client";

import { useState } from "react";
import { DemoNotice, buttonClass, fieldClass } from "@/components/InfoPage";

export function AccountForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="mx-auto max-w-sm space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="block">
        <span className="mb-1 block font-medium">Correo electrónico</span>
        <input required type="email" autoComplete="username" className={fieldClass} />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">Contraseña</span>
        <input required type="password" autoComplete="current-password" className={fieldClass} />
      </label>
      <button className={`${buttonClass} w-full`}>Entrar</button>
      {sent && <DemoNotice>Esta tienda es una demostración: el inicio de sesión de clientes no está habilitado.</DemoNotice>}
    </form>
  );
}
