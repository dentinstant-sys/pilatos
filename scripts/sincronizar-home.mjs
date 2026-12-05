// Trae los banners ACTUALES de la home de pilatos.com (versión escritorio y móvil), descarga las imágenes a
// public/images/home/ y actualiza src/content/home.json. La home de la tienda se lee de ese archivo.
//
// Requiere cheerio (solo para este script, no se instala en producción):   npm i --no-save cheerio
// Uso:
//   npm run home:sync
//   npm run home:sync -- --dry                      # solo muestra lo que encontró, sin descargar ni escribir
//   npm run home:sync -- --hero "https://.../banner.jpg" --hero-mobile "https://.../banner-movil.jpg" --hero-href "/productos"
//       (si el banner principal se carga por JavaScript y no aparece en el HTML, pásalo a mano: clic derecho
//        sobre la imagen en pilatos.com > "Copiar dirección de la imagen")
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

let cheerio;
try {
  cheerio = await import("cheerio");
} catch {
  console.error("Falta cheerio. Instálalo con:  npm i --no-save cheerio");
  process.exit(1);
}

const { values: o } = parseArgs({
  options: {
    base: { type: "string", default: "https://www.pilatos.com" },
    dry: { type: "boolean", default: false },
    hero: { type: "string" },
    "hero-mobile": { type: "string" },
    "hero-href": { type: "string", default: "/productos" },
  },
});

const BASE = o.base.replace(/\/$/, "");
const OUT_IMG = "public/images/home";
const OUT_JSON = "src/content/home.json";
const UA = {
  desktop: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  mobile: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1",
};

// ---------- enlaces: de las URLs de pilatos.com a las rutas de esta tienda ----------
const CATEGORIES = {
  accesorios: "Gorras,Morrales,Medias,Billeteras,Gorros,Otros Accesorios",
  camisetas: "Camisetas,Polos",
  jeans: "Jeans",
  tenis: "Tenis",
  zapatos: "Zapatos,Sandalias",
};
const BRANDS = { oakley: "Oakley", replay: "Replay", diesel: "Diesel", superdry: "Superdry", alpinestars: "Alpinestars", "new-balance": "New Balance", vans: "Vans", kipling: "Kipling", salomon: "Salomon", nike: "Nike", adidas: "Adidas", hoka: "Hoka", stance: "Stance", billabong: "Billabong", tennis: "Tennis" };

function mapHref(raw = "") {
  const clean = raw.replace(/^https?:\/\/[^/]+/i, "").replace(/\.html?$/i, "");
  const seg = clean.split(/[?#]/)[0].split("/").filter(Boolean).pop()?.toLowerCase() ?? "";
  const rest = decodeURIComponent(clean).toLowerCase();
  if (!seg) return "/productos";
  if (seg.includes("rastrea")) return "/rastrea-guia";
  if (seg.includes("reversso") || seg.includes("cambios")) return "/reversso";
  if (seg === "toda-la-tienda" || seg.startsWith("toda-la-tienda")) {
    if (/buzo|chaqueta/.test(rest)) return "/productos?categoria=Buzos,Chaquetas";
    return "/productos";
  }
  if (CATEGORIES[seg]) return `/productos?categoria=${encodeURIComponent(CATEGORIES[seg]).replace(/%2C/g, ",")}`;
  if (BRANDS[seg]) return `/productos?marca=${encodeURIComponent(BRANDS[seg])}`;
  if (/black|exclusivo|nuevo|oferta|sale/.test(seg)) return "/productos?orden=descuento";
  if (/buzo|chaqueta/.test(seg)) return "/productos?categoria=Buzos,Chaquetas";
  return "/productos";
}

// ---------- descarga ----------
async function getHtml(kind) {
  const res = await fetch(`${BASE}/`, { headers: { "user-agent": UA[kind], accept: "text/html", "accept-language": "es-CO,es;q=0.9" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} al pedir la home (${kind})`);
  return res.text();
}

const abs = (u) => new URL(u, `${BASE}/`).href;
const firstSrc = ($img) => {
  const cand = $img.attr("src") || $img.attr("data-src") || ($img.attr("srcset") || "").split(/\s+/)[0] || "";
  return cand.startsWith("data:") ? "" : cand;
};

// Cada bloque de la home de VTEX es un contenedor `render__container-id-<nombre>`
function extract(html) {
  const $ = cheerio.load(html);
  $("script,style,noscript,svg").remove();
  $("[class*='sticky-layout-0-x-wrapper--stickyHeaderDesk'], header, footer, [class*='footerLayout']").remove();
  const out = {};
  $("[class*='render__container-id-']").each((_, el) => {
    const id = ($(el).attr("class") || "").match(/render__container-id-(\S+)/)?.[1];
    if (!id) return;
    const items = [];
    const seen = new Set();
    $(el).find("img").each((__, img) => {
      const $img = $(img);
      const src = firstSrc($img);
      if (!src || seen.has(src)) return;
      seen.add(src);
      items.push({ src: abs(src), href: $img.closest("a").attr("href") ?? "", alt: ($img.attr("alt") || "").trim(), cls: $img.attr("class") || "" });
    });
    const texts = $(el).find("h1,h2,h3,p").map((__, t) => $(t).text().replace(/\s+/g, " ").trim()).get().filter(Boolean);
    const links = $(el).find("a").map((__, a) => ({ href: $(a).attr("href") ?? "", text: $(a).text().replace(/\s+/g, " ").trim(), img: firstSrc($(a).find("img").first()) })).get();
    out[id] = { items: [...(out[id]?.items ?? []), ...items], texts: [...(out[id]?.texts ?? []), ...texts], links: [...(out[id]?.links ?? []), ...links] };
  });
  return out;
}

const [deskHtml, mobHtml] = await Promise.all([getHtml("desktop"), getHtml("mobile")]);
const desk = extract(deskHtml);
const mob = extract(mobHtml);
console.log("Contenedores en escritorio:", Object.keys(desk).join(", ") || "(ninguno)");
console.log("Contenedores en móvil:     ", Object.keys(mob).join(", ") || "(ninguno)");

// nombre del bloque en la tienda -> contenedores de VTEX (escritorio, móvil)
const MAP = {
  cinta: [["slider-cinta-multibanner-home"], ["slider-cinta-multibanner-home"]],
  hero: [["slider-video-imagen"], ["slider-video-imagen"]],
  descuento: [["bannerDescuento"], ["bannerDescuento"]],
  departamentos: [["images__department--desk"], ["images__department--mob", "images__department--desk"]],
  categorias: [["bannersCategorias"], ["bannersCategorias"]],
  marcas: [["image-list-marcas-destacadas"], ["image-list-marcas-destacadas"]],
  devolucion: [["cambio-devolucionesHome"], ["cambio-devolucionesHome"]],
};
const pick = (source, ids) => {
  for (const id of ids) if (source[id]?.items.length) return source[id].items;
  return [];
};

const current = JSON.parse(await readFile(OUT_JSON, "utf8"));
const next = structuredClone(current);
const downloads = new Map(); // url -> archivo local

const localName = (url) => {
  const base = decodeURIComponent(new URL(url).pathname.split("/").pop() || "img").replace(/[^\w.-]+/g, "-");
  return base.length > 80 ? base.slice(-80) : base;
};
const register = (url) => {
  const name = localName(url);
  downloads.set(url, name);
  return `/images/home/${name}`;
};
const toBanner = (i) => ({ img: register(i.src), href: mapHref(i.href), alt: i.alt || undefined });

const report = [];
for (const [slot, [deskIds, mobIds]] of Object.entries(MAP)) {
  const d = pick(desk, deskIds);
  let m = pick(mob, mobIds);
  // Si el HTML móvil trae exactamente lo mismo que el de escritorio, no hay variante móvil
  if (m.length && JSON.stringify(m.map((x) => x.src)) === JSON.stringify(d.map((x) => x.src))) m = [];
  if (d.length) next[slot].desktop = d.map(toBanner);
  if (m.length) next[slot].mobile = m.map(toBanner);
  report.push(`${slot}: ${d.length} escritorio, ${m.length} móvil${d.length ? "" : "  (sin cambios: no apareció en el HTML)"}`);
}

// Banner principal indicado a mano (a veces se carga por JavaScript y no viene en el HTML)
if (o.hero) {
  next.hero.desktop = [{ img: register(o.hero), href: o["hero-href"], alt: "Banner principal" }];
  next.hero.mobile = o["hero-mobile"] ? [{ img: register(o["hero-mobile"]), href: o["hero-href"], alt: "Banner principal" }] : [];
  report.push("hero: indicado a mano");
}

// Promesas (rastreo, envíos, cambios), título de la sección de productos, marcas y texto SEO
const promesas = (desk["brands-promise"]?.links ?? []).filter((l) => l.text && l.img);
if (promesas.length) {
  next.promesas = promesas.slice(0, 4).map((l) => ({ img: register(abs(l.img)), href: mapHref(l.href), texto: l.text }));
  report.push(`promesas: ${next.promesas.length}`);
}
const looks = desk["shop--the--looks"]?.texts?.[0] ?? mob["shop--the--looks"]?.texts?.[0];
if (looks) next.tituloLooks = looks;
const marcasTitulo = desk["marcas-destacadas"]?.texts?.[0];
if (marcasTitulo) next.tituloMarcas = marcasTitulo;
const h1 = desk["h1-pilatoshome"]?.texts;
if (h1?.length) {
  next.h1 = h1[0];
  if (h1[1]) next.seo = h1[1];
}

console.log("\n" + report.join("\n"));
if (!report.some((r) => !r.includes("sin cambios"))) console.log("\nNo se encontró nada nuevo en el HTML. Revisa la lista de contenedores de arriba.");
if (o.dry) {
  console.log("\n(--dry) Imágenes que se descargarían:");
  for (const [u, n] of downloads) console.log(` - ${n}  <-  ${u}`);
  process.exit(0);
}

await mkdir(OUT_IMG, { recursive: true });
let ok = 0;
for (const [url, name] of downloads) {
  try {
    const res = await fetch(url, { headers: { "user-agent": UA.desktop } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(path.join(OUT_IMG, name), Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) {
    console.warn(`⚠ No se pudo bajar ${url}: ${e.message}`);
  }
}
await writeFile(OUT_JSON, JSON.stringify(next, null, 2) + "\n");
console.log(`\n✔ ${ok}/${downloads.size} imágenes en ${OUT_IMG} y ${OUT_JSON} actualizado. Recarga la tienda.`);
