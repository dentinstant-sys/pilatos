const PIXEL_ID = "1206789815212828";
export const CLAVE = "cookies-marketing";

export function cargarPixel() {
  const w = window as any;
  if (w.fbq) return;
  const n: any = (w.fbq = function (...args: any[]) {
    n.callMethod ? n.callMethod(...args) : n.queue.push(args);
  });
  w._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);

  w.fbq("init", PIXEL_ID);
  w.fbq("track", "PageView");
}

export function evento(nombre: string, datos = {}, eventID?: string) {
  if (localStorage.getItem(CLAVE) !== "si") return;
  cargarPixel();
  (window as any).fbq("track", nombre, datos, eventID ? { eventID } : undefined);
}