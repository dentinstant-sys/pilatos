import { formatPrice } from "./format";
import type { Mail } from "./email";

export type OrderEmailData = {
  orderId: string;
  cliente: { nombre: string; correo: string; departamento: string; ciudad: string; direccion: string; direccionExtra?: string };
  items: { name: string; quantity: number; unitPrice: number; size?: string | null; color?: string | null }[];
  subtotal: number;
  descuento: number;
  envio: { nombre: string; dias: string; precio: number };
  total: number;
  cupon?: string;
  payUrl: string;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Correo de confirmación del pedido: resumen de la cuenta, datos de entrega y enlace para completar el pago
export function buildOrderEmail(o: OrderEmailData): Mail {
  const variant = (i: OrderEmailData["items"][number]) => [i.color, i.size && `Talla ${i.size}`].filter(Boolean).join(" · ");
  const shipping = o.envio.precio ? formatPrice(o.envio.precio) : "Gratis";
  const address = [o.cliente.direccion, o.cliente.direccionExtra, `${o.cliente.ciudad}, ${o.cliente.departamento}`].filter(Boolean).join(" · ");

  const rows = o.items
    .map(
      (i) => `<tr>
        <td style="padding:10px 0;border-bottom:1px solid #eee">${esc(i.name)}${variant(i) ? `<br><span style="color:#777;font-size:12px">${esc(variant(i))}</span>` : ""}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #eee;text-align:center">${i.quantity}</td>
        <td style="padding:10px 0;border-bottom:1px solid #eee;text-align:right">${formatPrice(i.unitPrice * i.quantity)}</td>
      </tr>`,
    )
    .join("");
  const line = (label: string, value: string, extra = "") =>
    `<tr><td colspan="2" style="padding:4px 0;${extra}">${label}</td><td style="padding:4px 0;text-align:right;${extra}">${value}</td></tr>`;

  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;color:#111">
  <div style="max-width:560px;margin:0 auto;background:#fff">
    <div style="background:#000;color:#fff;padding:20px 24px;font-size:22px;font-weight:900;letter-spacing:1px">PILATOS</div>
    <div style="padding:24px">
      <h1 style="margin:0 0 8px;font-size:20px">¡Gracias por tu compra, ${esc(o.cliente.nombre.split(" ")[0])}!</h1>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.5">Recibimos tu pedido <strong>${esc(o.orderId)}</strong>. Lo prepararemos en cuanto se confirme el pago.</p>
      <p style="margin:0 0 20px"><a href="${esc(o.payUrl)}" style="display:inline-block;background:#000;color:#fff;text-decoration:none;padding:12px 22px;font-size:13px;font-weight:bold;text-transform:uppercase">Completar el pago</a></p>
      <p style="margin:0 0 20px;font-size:12px;color:#777">Si ya pagaste, ignora este botón.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <thead><tr style="font-size:12px;color:#777;text-align:left"><th style="padding-bottom:6px;font-weight:normal">Producto</th><th style="padding-bottom:6px;font-weight:normal;text-align:center">Cant.</th><th style="padding-bottom:6px;font-weight:normal;text-align:right">Valor</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot>
          ${line("Subtotal", formatPrice(o.subtotal), "padding-top:12px;")}
          ${o.descuento ? line(`Descuento${o.cupon ? ` (${esc(o.cupon)})` : ""}`, `-${formatPrice(o.descuento)}`, "color:#0a7a3d;") : ""}
          ${line(`Envío (${esc(o.envio.dias)})`, shipping)}
          ${line("Total", formatPrice(o.total), "font-size:16px;font-weight:bold;padding-top:10px;")}
        </tfoot>
      </table>
      <h2 style="margin:24px 0 6px;font-size:14px">Entrega</h2>
      <p style="margin:0;font-size:14px;line-height:1.5">${esc(address)}<br>${esc(o.envio.nombre)}: entre ${esc(o.envio.dias)} después de confirmado el pago.</p>
      <p style="margin:24px 0 0;font-size:12px;color:#777">Guarda este correo con la referencia ${esc(o.orderId)}. Si tienes dudas, responde a este mensaje.</p>
    </div>
  </div></body></html>`;

  const text = [
    `¡Gracias por tu compra, ${o.cliente.nombre.split(" ")[0]}!`,
    `Recibimos tu pedido ${o.orderId}. Lo prepararemos en cuanto se confirme el pago.`,
    `Completar el pago: ${o.payUrl}`,
    "",
    ...o.items.map((i) => `${i.quantity} x ${i.name}${variant(i) ? ` (${variant(i)})` : ""} - ${formatPrice(i.unitPrice * i.quantity)}`),
    "",
    `Subtotal: ${formatPrice(o.subtotal)}`,
    ...(o.descuento ? [`Descuento: -${formatPrice(o.descuento)}`] : []),
    `Envío (${o.envio.dias}): ${shipping}`,
    `Total: ${formatPrice(o.total)}`,
    "",
    `Entrega: ${address}`,
  ].join("\n");

  return { to: o.cliente.correo, subject: `Confirmación de tu pedido ${o.orderId}`, html, text, bcc: process.env.ORDER_NOTIFY_EMAIL || undefined };
}
