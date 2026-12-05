// Descarga la lista completa de departamentos y municipios de Colombia (API pública api-colombia.com)
// y reemplaza src/content/colombia.json. Sin dependencias (Node 18+).
// Uso:  npm run ciudades:sync          (con --dry solo muestra los totales)
import { writeFile } from "node:fs/promises";

const BASE = "https://api-colombia.com/api/v1";
const dry = process.argv.includes("--dry");
const get = async (p) => {
  const res = await fetch(`${BASE}${p}`, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${p}`);
  return res.json();
};
const clean = (s) => String(s).replace(/\s+/g, " ").trim();

const departments = await get("/Department");
const out = {};
for (const d of departments) {
  const cities = await get(`/Department/${d.id}/cities`);
  const name = /bogot/i.test(d.name) ? "Bogotá D.C." : clean(d.name);
  out[name] = [...new Set(cities.map((c) => (/bogot/i.test(c.name) ? "Bogotá D.C." : clean(c.name))))].sort((a, b) => a.localeCompare(b, "es"));
  process.stdout.write(`${name}: ${out[name].length}\n`);
}
const total = Object.values(out).reduce((n, v) => n + v.length, 0);
console.log(`\n${Object.keys(out).length} departamentos, ${total} municipios`);
if (Object.keys(out).length < 30 || total < 1000) throw new Error("La respuesta parece incompleta; no se escribe nada.");
if (!dry) {
  await writeFile("src/content/colombia.json", JSON.stringify(out, null, 1) + "\n");
  console.log("✔ src/content/colombia.json actualizado");
}
