import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

// Firestore con la identidad del servidor. Solo lo usa el webhook de Bold (/api/webhooks/bold) para marcar pedidos como
// pagados, algo que las reglas permiten únicamente al admin. El resto de la tienda (checkout, cupones, suscripción) no lo necesita.
// Usa un usuario de Firebase Authentication de admin en SERVER_EMAIL / SERVER_PASSWORD.
const NAME = "servidor";
let ready: Promise<Firestore> | null = null;

export function getServerDb(): Promise<Firestore> {
  ready ??= (async () => {
    const email = process.env.SERVER_EMAIL;
    const password = process.env.SERVER_PASSWORD;
    if (!email || !password) throw new Error("Faltan SERVER_EMAIL y SERVER_PASSWORD en .env.local");

    const app = getApps().some((a) => a.name === NAME)
      ? getApp(NAME)
      : initializeApp(
          {
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyAvh6msANNC1vrC_k-z8NC7-c_oG-R8pCQ",
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "pilatos-28.firebaseapp.com",
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "pilatos-28",
          },
          NAME,
        );
    await signInWithEmailAndPassword(getAuth(app), email, password);
    return getFirestore(app);
  })().catch((e) => {
    ready = null; // permite reintentar si falló el inicio de sesión
    throw e;
  });
  return ready;
}
