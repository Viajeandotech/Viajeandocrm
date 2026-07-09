"use client";

import { useEffect, useState } from "react";
import Input from "./Input";
import { Lead } from "@/app/types/Lead";
import { LEAD_STATUSES, LeadStatus } from "@/app/constants/leadStatus";

export type LeadFormData = Omit<Lead, "id" | "fecha">;

type LeadModalProps = {
  open: boolean;
  onClose: () => void;
  onSave: (data: LeadFormData) => void;
  leadToEdit?: Lead | null;
};

type FormState = {
  nombre: string;
  whatsapp: string;
  destino: string;
  estado: LeadStatus;
};

const EMPTY_FORM: FormState = {
  nombre: "",
  whatsapp: "",
  destino: "",
  estado: "Nuevo",
};

export default function LeadModal({
  open,
  onClose,
  onSave,
  leadToEdit = null,
}: LeadModalProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const isEditing = leadToEdit !== null;

  // Precarga el formulario con los datos del lead cuando se abre en modo edición,
  // y lo limpia cuando se abre en modo creación.
  useEffect(() => {
    if (!open) return;

    setForm(
      leadToEdit
        ? {
            nombre: leadToEdit.nombre,
            whatsapp: leadToEdit.whatsapp,
            destino: leadToEdit.destino,
            estado: leadToEdit.estado,
          }
        : EMPTY_FORM
    );
    setErrors({});
  }, [open, leadToEdit]);

  if (!open) return null;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit() {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.nombre.trim()) {
      nextErrors.nombre = "El nombre es obligatorio";
    }

    if (!form.whatsapp.trim()) {
      nextErrors.whatsapp = "El WhatsApp es obligatorio";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      nombre: form.nombre.trim(),
      whatsapp: form.whatsapp.trim(),
      destino: form.destino.trim() || "Sin destino",
      estado: form.estado,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">
        <h2 className="mb-6 text-3xl font-bold text-pink-600">
          {isEditing ? "✏️ Editar Lead" : "✨ Nuevo Lead"}
        </h2>

        <div className="space-y-4">
          <Input
            label="Nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej. María Pérez"
            error={errors.nombre}
          />

          <Input
            label="WhatsApp"
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="987654321"
            error={errors.whatsapp}
          />

          <Input
            label="Destino"
            name="destino"
            value={form.destino}
            onChange={handleChange}
            placeholder="Cartagena"
          />

          <div className="flex flex-col gap-2">
            <label htmlFor="estado" className="text-sm font-semibold text-gray-700">
              Estado
            </label>

            <select
              id="estado"
              name="estado"
              value={form.estado}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition bg-white"
            >
              {LEAD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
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
            onClick={handleSubmit}
            className="rounded-xl bg-pink-600 px-5 py-2 text-white hover:bg-pink-700"
          >
            {isEditing ? "Guardar cambios" : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}
