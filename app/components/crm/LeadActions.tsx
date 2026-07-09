import { PencilIcon, TrashIcon } from "@/app/components/ui/icons";

type LeadActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function LeadActions({ onEdit, onDelete }: LeadActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onEdit}
        aria-label="Editar lead"
        className="rounded-lg p-2 text-gray-500 transition hover:bg-pink-50 hover:text-pink-600"
      >
        <PencilIcon />
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label="Eliminar lead"
        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
      >
        <TrashIcon />
      </button>
    </div>
  );
}
