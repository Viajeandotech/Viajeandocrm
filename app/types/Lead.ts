import { LeadStatus } from "@/app/constants/leadStatus";

export type Lead = {
  id: number;
  nombre: string;
  whatsapp: string;
  destino: string;
  estado: LeadStatus;
  fecha: string;
};
