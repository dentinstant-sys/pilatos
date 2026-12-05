// Lógica pura del cupón de bienvenida (se usa en el servidor y en el checkout para mostrar el resumen)
export const WELCOME_PERCENT = 10;
export const COUPON_PREFIX = "PILATOS10-";
export const COUPON_RE = /^PILATOS10-[A-Z0-9]{6}$/;

export const normalizeCode = (s: unknown) => (typeof s === "string" ? s.trim().toUpperCase() : "");
export const normalizeEmail = (s: unknown) => (typeof s === "string" ? s.trim().toLowerCase() : "");
export const isEmail = (s: string) => s.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export const applyDiscount = (total: number, percent: number) => Math.round((total * percent) / 100);
