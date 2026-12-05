// Envío de correos con Resend (https://resend.com) usando fetch: no necesita instalar nada.
// Variables: RESEND_API_KEY (obligatoria para enviar), EMAIL_FROM (remitente), ORDER_NOTIFY_EMAIL (copia para la tienda, opcional).
// Si falta RESEND_API_KEY no se envía nada y la compra sigue funcionando.
export type Mail = { to: string; subject: string; html: string; text: string; bcc?: string };

export async function sendEmail(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("Correo no enviado: falta RESEND_API_KEY");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "Pilatos <onboarding@resend.dev>",
        to: [mail.to],
        ...(mail.bcc && { bcc: [mail.bcc] }),
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      console.error("Resend rechazó el correo:", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (e) {
    console.error("Error enviando correo:", e);
    return false;
  }
}
