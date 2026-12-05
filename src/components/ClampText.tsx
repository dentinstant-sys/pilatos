"use client";

import { useState } from "react";

// Texto recortado a 4 líneas con botón "Mostrar más", como en la ficha original
export function ClampText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <p className={`text-sm leading-relaxed text-neutral-700 ${open ? "" : "line-clamp-4"}`}>{text}</p>
      {text.length > 220 && (
        <button type="button" onClick={() => setOpen((o) => !o)} className="mt-2 text-xs font-semibold underline">
          {open ? "Mostrar menos" : "Mostrar más"}
        </button>
      )}
    </div>
  );
}
