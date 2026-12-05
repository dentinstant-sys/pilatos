import data from "@/content/colombia.json";

// Departamentos y ciudades para el formulario de envío. La lista de ciudades se completa con `npm run ciudades:sync`.
const GEO = data as Record<string, string[]>;

export const DEPARTAMENTOS = Object.keys(GEO).sort((a, b) => a.localeCompare(b, "es"));
export const ciudadesDe = (departamento: string) => GEO[departamento] ?? [];
export const ciudadValida = (departamento: string, ciudad: string) => ciudadesDe(departamento).includes(ciudad);

export const DOC_TYPES = [
  { id: "CC", label: "Cédula de ciudadanía" },
  { id: "CE", label: "Cédula de extranjería" },
  { id: "NIT", label: "NIT" },
  { id: "PAS", label: "Pasaporte" },
  { id: "TI", label: "Tarjeta de identidad" },
] as const;

export const documentoValido = (tipo: string, numero: string) =>
  DOC_TYPES.some((t) => t.id === tipo) && /^[A-Za-z0-9-]{5,20}$/.test(numero);
