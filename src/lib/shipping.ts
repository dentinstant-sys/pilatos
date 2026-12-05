// Opciones de envío. `precio` es el costo del envío en COP (0 = gratis). Ajústalo al costo real de tu tienda.
export type ShippingOption = { id: string; nombre: string; dias: string; precio: number };

export const SHIPPING_OPTIONS: ShippingOption[] = [
  { id: "estandar", nombre: "Envío estándar", dias: "4 a 8 días hábiles", precio: 0 },
];

// Envío gratis en compras desde este valor (el sitio original lo ofrece desde $400.000)
export const FREE_SHIPPING_FROM = 400000;

export const findShipping = (id: unknown) => SHIPPING_OPTIONS.find((o) => o.id === id);
export const shippingPrice = (o: ShippingOption, subtotal: number) => (subtotal >= FREE_SHIPPING_FROM ? 0 : o.precio);
