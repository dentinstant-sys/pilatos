// Sube el catálogo de scripts/products.seed.json a la colección "productos" de Firestore.
// Uso:  ADMIN_EMAIL=tu@correo.com ADMIN_PASSWORD=tu-clave npm run migrar:productos
// Es seguro repetirlo: los productos que ya existen se saltan (agrega --force para sobrescribirlos).
import { readFileSync } from "node:fs";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { collection, doc, getDocs, getFirestore, serverTimestamp, writeBatch } from "firebase/firestore";

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Falta ADMIN_EMAIL y ADMIN_PASSWORD (el usuario administrador creado en Firebase Authentication).");
  process.exit(1);
}
const force = process.argv.includes("--force");

const app = initializeApp({
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyAvh6msANNC1vrC_k-z8NC7-c_oG-R8pCQ",
  authDomain: "pilatos-28.firebaseapp.com",
  projectId: "pilatos-28",
});
const db = getFirestore(app);

await signInWithEmailAndPassword(getAuth(app), ADMIN_EMAIL, ADMIN_PASSWORD);

const seed = JSON.parse(readFileSync(new URL("./products.seed.json", import.meta.url), "utf8"));
const existing = new Set((await getDocs(collection(db, "productos"))).docs.map((d) => d.id));
const todo = seed.filter((p) => force || !existing.has(p.slug));
console.log(`${seed.length} en el archivo, ${existing.size} ya en Firestore, ${todo.length} por subir.`);

for (let i = 0; i < todo.length; i += 100) {
  const batch = writeBatch(db);
  for (const p of todo.slice(i, i + 100)) {
    batch.set(doc(db, "productos", p.slug), { ...p, activo: true, creadoEn: serverTimestamp() });
  }
  await batch.commit();
  console.log(`Subidos ${Math.min(i + 100, todo.length)} / ${todo.length}`);
}
console.log("Listo.");
process.exit(0);
