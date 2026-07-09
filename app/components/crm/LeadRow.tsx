import { Lead } from "@/app/types/Lead";
import EstadoBadge from "./EstadoBadge";
import LeadActions from "./LeadActions";

type LeadRowProps = {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
};

export default function LeadRow({ lead, onEdit, onDelete }: LeadRowProps) {
  return (
    <tr className="border-b hover:bg-pink-50 transition">
      <td className="p-4">{lead.nombre}</td>
      <td className="p-4">{lead.destino}</td>
      <td className="p-4">
        <EstadoBadge estado={lead.estado} />
      </td>
      <td className="p-4">{lead.fecha}</td>
      <td className="p-4">
        <LeadActions onEdit={() => onEdit(lead)} onDelete={() => onDelete(lead)} />
      </td>
    </tr>
  );
}
