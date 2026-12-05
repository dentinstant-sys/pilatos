"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Footer.module.css";

// Formulario de suscripción del footer. No envía datos a ningún servidor: solo valida y muestra confirmación.
export function NewsletterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ codigo: string; yaSuscrito?: boolean; usado?: boolean } | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const f = new FormData(formEl);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: f.get("first_name"),
          apellido: f.get("last_name"),
          telefono: f.get("telephone"),
          correo: f.get("email"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.codigo) {
        setResult(data);
        formEl.reset();
      } else {
        setError(data.error ?? "No se pudo completar la suscripción.");
      }
    } catch {
      setError("No se pudo conectar con el servidor.");
    }
    setLoading(false);
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.grid}>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="nl-first">Nombre<span> *</span></label>
          <input id="nl-first" className={styles.input} type="text" name="first_name" required autoComplete="given-name" />
        </div>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="nl-last">Apellido<span> *</span></label>
          <input id="nl-last" className={styles.input} type="text" name="last_name" required autoComplete="family-name" />
        </div>
        <div className={`${styles.group} ${styles.full}`}>
          <label className={styles.label} htmlFor="nl-tel">Número de teléfono<span> *</span></label>
          <input id="nl-tel" className={styles.input} type="tel" name="telephone" required autoComplete="tel" />
        </div>
        <div className={`${styles.group} ${styles.full}`}>
          <label className={styles.label} htmlFor="nl-mail">Correo electrónico<span> *</span></label>
          <input id="nl-mail" className={styles.input} type="email" name="email" required autoComplete="email" />
        </div>
      </div>
      <button type="submit" className={styles.submit} disabled={loading}>{loading ? "ENVIANDO…" : "INSCRÍBETE"}</button>
      <div className={styles.check}>
        <input id="footer-terms" className={styles.checkbox} type="checkbox" required />
        <label htmlFor="footer-terms" className={styles.checkLabel}>
          Acepto la <Link href="/politicas">política de privacidad</Link> y los <Link href="/terminos-condiciones">términos y condiciones</Link>
        </label>
      </div>
      {error && <p className={styles.ok} role="alert" style={{ color: "#c00" }}>{error}</p>}
      {result && (
        <p className={styles.ok} role="status">
          {result.usado
            ? "Ya estabas suscrito y tu código de bienvenida ya fue usado."
            : <>{result.yaSuscrito ? "Ya estabas suscrito. " : "¡Gracias! "}Tu código del 10% de descuento en tu primera compra es <strong>{result.codigo}</strong>. Úsalo en el pago con el mismo correo.</>}
        </p>
      )}
    </form>
  );
}
