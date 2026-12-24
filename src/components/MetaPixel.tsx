"use client";
import { useEffect, useState } from "react";
import { cargarPixel, CLAVE } from "@/lib/pixel";

export default function MetaPixel() {
  const [preguntar, setPreguntar] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem(CLAVE);
    if (v === "si") cargarPixel();
    if (!v) setPreguntar(true);
  }, []);

  const responder = (v: "si" | "no") => {
    localStorage.setItem(CLAVE, v);
    setPreguntar(false);
    if (v === "si") cargarPixel();
  };

  if (!preguntar) return null;
  return (
    <div style={{ position: "fixed", bottom: 16, left: 16, right: 16, zIndex: 9999, padding: 16, background: "#fff", color: "#111", border: "1px solid #ccc" }}>
      <p>Usamos cookies de Meta para medir y personalizar anuncios.</p>
      <button onClick={() => responder("no")}>Rechazar</button>{" "}
      <button onClick={() => responder("si")}>Aceptar</button>
    </div>
  );
}