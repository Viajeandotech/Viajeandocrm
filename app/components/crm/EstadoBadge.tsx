import { LeadStatus, LEAD_STATUS_STYLES } from "@/app/constants/leadStatus";

type EstadoBadgeProps = {
  estado: LeadStatus;
};

export default function EstadoBadge({ estado }: EstadoBadgeProps) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${LEAD_STATUS_STYLES[estado]}`}
    >
      {estado}
    </span>
  );
}
