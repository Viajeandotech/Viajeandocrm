"use client";

import Input from "./Input";

type NewLeadModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function NewLeadModal({
  open,
  onClose,
}: NewLeadModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">

        <h2 className="mb-6 text-3xl font-bold text-pink-600">
          ✨ Nuevo Lead
        </h2>

        <div className="space-y-4">

          <Input
            label="Nombre"
            placeholder="Ej. María Pérez"
          />

          <Input
            label="WhatsApp"
            placeholder="987654321"
          />

          <Input
            label="Destino"
            placeholder="Cartagena"
          />

          <Input
            label="Estado"
            placeholder="Nuevo"
          />

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-gray-300 px-5 py-2 hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            type="button"
            className="rounded-xl bg-pink-600 px-5 py-2 text-white hover:bg-pink-700"
          >
            Guardar
          </button>

        </div>

      </div>
    </div>
  );
}