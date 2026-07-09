// Pipeline fijo de estados para un Lead.
// Centralizado aquí para que CRM, Reportes y Dashboard
// siempre hablen el mismo idioma (evita strings libres tipo "nuevo" vs "Nuevo").

export const LEAD_STATUSES = [
  "Nuevo",
  "Contactado",
  "Cotizado",
  "Interesada",
  "Ganado",
  "Perdido",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_STYLES: Record<LeadStatus, string> = {
  Nuevo: "bg-blue-100 text-blue-700",
  Contactado: "bg-amber-100 text-amber-700",
  Cotizado: "bg-purple-100 text-purple-700",
  Interesada: "bg-pink-100 text-pink-600",
  Ganado: "bg-emerald-100 text-emerald-700",
  Perdido: "bg-red-100 text-red-600",
};
