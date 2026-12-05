// Importa productos nuevos del catálogo público de pilatos.com (VTEX) directamente a Firestore.
// Salta los que ya tienes (mismo slug o mismo id) y solo sube los nuevos.
//
// Uso (desde la carpeta tienda):
//   ADMIN_EMAIL=tu@correo.com ADMIN_PASSWORD='tu-clave' npm run importar:productos            # 300 nuevos
//   ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run importar:productos -- --max 150                # otra cantidad
//   ... npm run importar:productos -- --dry                                                  # solo muestra qué subiría
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { collection, doc, getDocs, getFirestore, serverTimestamp, writeBatch } from "firebase/firestore";
import { parseArgs } from "node:util";

const { values: opts } = parseArgs({
  options: {
    base: { type: "string", default: "https://www.pilatos.com" },
    max: { type: "string", default: "300" },
    delay: { type: "string", default: "600" },
    dry: { type: "boolean", default: false },
  },
  allowPositionals: true,
});

const PAGE = 50; // VTEX entrega como máximo 50 por petición
const VTEX_MAX = 2500; // y no permite paginar más allá de 2500 resultados
const max = Number(opts.max);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- Firestore ----------
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!opts.dry && (!ADMIN_EMAIL || !ADMIN_PASSWORD)) {
  console.error("Falta ADMIN_EMAIL y ADMIN_PASSWORD (el usuario administrador de Firebase Authentication).");
  process.exit(1);
}
const app = initializeApp({
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyAvh6msANNC1vrC_k-z8NC7-c_oG-R8pCQ",
  authDomain: "pilatos-28.firebaseapp.com",
  projectId: "pilatos-28",
});
const db = getFirestore(app);
if (!opts.dry) await signInWithEmailAndPassword(getAuth(app), ADMIN_EMAIL, ADMIN_PASSWORD);

const have = await getDocs(collection(db, "productos"));
const knownSlugs = new Set(have.docs.map((d) => d.id));
const knownIds = new Set(have.docs.map((d) => String(d.data().id)));
console.log(`Ya tienes ${knownSlugs.size} productos en Firestore.`);

// ---------- Catálogo de Pilatos ----------
async function fetchJson(url, retries = 2) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: { accept: "application/json", "user-agent": "Mozilla/5.0 (compatible; importar-productos)" } });
    if (res.ok) {
      try {
        return JSON.parse(await res.text());
      } catch {
        throw new Error("La respuesta de Pilatos no es JSON (puede estar bloqueando las peticiones).");
      }
    }
    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      await sleep(1500 * (attempt + 1));
      continue;
    }
    throw new Error(`HTTP ${res.status} en ${url}`);
  }
}

const stripHtml = (s = "") => s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const https = (u = "") => u.replace(/^http:/, "https:");

function skuVariations(item) {
  const out = {};
  for (const v of Array.isArray(item.variations) ? item.variations : []) {
    if (typeof v === "string") {
      const val = item[v];
      if (val != null) out[v.toLowerCase()] = Array.isArray(val) ? val[0] : val;
    } else if (v?.name) {
      out[v.name.toLowerCase()] = Array.isArray(v.values) ? v.values[0] : v.values;
    }
  }
  return out;
}

function normalizeSku(item) {
  const vars = skuVariations(item);
  const seller = item.sellers?.find((s) => s.sellerDefault) ?? item.sellers?.[0];
  const offer = seller?.commertialOffer ?? {};
  const price = Number(offer.Price ?? 0);
  const stock = Number(offer.AvailableQuantity ?? 0);
  return {
    id: String(item.itemId),
    size: vars.talla ?? vars.size ?? null,
    color: vars.color ?? null,
    price,
    listPrice: Number(offer.ListPrice ?? price),
    stock,
    available: stock > 0 && price > 0,
  };
}

function normalize(p) {
  const skus = (p.items ?? []).map(normalizeSku);
  const rep = skus.find((s) => s.available) ?? skus[0];
  const price = rep?.price ?? 0;
  const listPrice = rep?.listPrice ?? price;

  const images = [];
  for (const item of p.items ?? []) {
    for (const img of item.images ?? []) {
      const url = https(img.imageUrl);
      if (url && !images.includes(url)) images.push(url);
    }
    if (images.length >= 4) break;
  }

  const paths = (p.categories ?? []).map((c) => c.split("/").filter(Boolean));
  paths.sort((a, b) => b.length - a.length);
  const categoryPath = paths[0] ?? [];
  const numeric = (a, b) => String(a).localeCompare(String(b), "es", { numeric: true });
  const uniq = (arr) => [...new Set(arr.filter(Boolean))];

  return {
    id: String(p.productId),
    slug: p.linkText,
    name: p.productName,
    brand: p.brand,
    description: stripHtml(p.description),
    category: categoryPath.at(-1) ?? "Sin categoría",
    categoryPath,
    price,
    listPrice,
    discount: listPrice > price ? Math.round((1 - price / listPrice) * 100) : 0,
    images,
    sizes: uniq(skus.filter((s) => s.available).map((s) => s.size)).sort(numeric),
    colors: uniq(skus.filter((s) => s.available).map((s) => s.color)),
    available: skus.some((s) => s.available),
    skus,
  };
}

const fresh = new Map();
const base = opts.base.replace(/\/$/, "");
for (let from = 0; fresh.size < max && from < VTEX_MAX; from += PAGE) {
  const url = `${base}/api/catalog_system/pub/products/search?_from=${from}&_to=${from + PAGE - 1}`;
  process.stdout.write(`→ Pilatos ${from}-${from + PAGE - 1} ... `);
  let batch;
  try {
    batch = await fetchJson(url);
  } catch (err) {
    if (!fresh.size) throw err;
    console.log("falló");
    console.warn(`⚠ ${err.message}\n  Se sigue con los ${fresh.size} nuevos obtenidos.`);
    break;
  }
  const before = fresh.size;
  for (const raw of batch) {
    const p = normalize(raw);
    const ok = p.available && p.slug && p.images.length > 0 && p.price > 0;
    if (ok && !knownSlugs.has(p.slug) && !knownIds.has(p.id) && !fresh.has(p.slug)) fresh.set(p.slug, p);
    if (fresh.size >= max) break;
  }
  console.log(`${batch.length} leídos, ${fresh.size - before} nuevos`);
  if (batch.length < PAGE) break;
  await sleep(Number(opts.delay));
}

const list = [...fresh.values()];
if (!list.length) {
  console.log("No se encontraron productos nuevos.");
  process.exit(0);
}
if (list.length < max) console.log(`Solo hay ${list.length} productos nuevos disponibles (pediste ${max}).`);

if (opts.dry) {
  console.log(`\n(--dry) Se subirían ${list.length} productos. Ejemplos:`);
  for (const p of list.slice(0, 8)) console.log(` - ${p.brand} · ${p.name} (${p.categoryPath.join(" > ")})`);
  process.exit(0);
}

for (let i = 0; i < list.length; i += 100) {
  const batch = writeBatch(db);
  for (const p of list.slice(i, i + 100)) batch.set(doc(db, "productos", p.slug), { ...p, activo: true, creadoEn: serverTimestamp() });
  await batch.commit();
  console.log(`Subidos ${Math.min(i + 100, list.length)} / ${list.length}`);
}
console.log("Listo. La tienda los mostrará en menos de un minuto.");
process.exit(0);
