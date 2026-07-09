"use client";

import { useMemo, useState } from "react";
import LeadRow from "./LeadRow";
import LeadModal, { LeadFormData } from "./LeadModal";
import LeadFilters, { StatusFilter } from "./LeadFilters";
import ConfirmDialog from "@/app/components/ui/ConfirmDialog";
import { initialLeads } from "./LeadData";
import { Lead } from "@/app/types/Lead";

export default function LeadTable() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [deletingLead, setDeletingLead] = useState<Lead | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Todos");

  const filteredLeads = useMemo(() => {
    const term = search.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchesSearch =
        term.length === 0 ||
        lead.nombre.toLowerCase().includes(term) ||
        lead.whatsapp.toLowerCase().includes(term) ||
        lead.destino.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "Todos" || lead.estado === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, statusFilter]);

  function handleOpenCreate() {
    setEditingLead(null);
    setModalOpen(true);
  }

  function handleOpenEdit(lead: Lead) {
    setEditingLead(lead);
    setModalOpen(true);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setEditingLead(null);
  }

  function handleSaveLead(data: LeadFormData) {
    if (editingLead) {
      // Modo edición: actualiza el lead existente, sin crear uno nuevo
      // ni cambiar su posición en la lista.
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === editingLead.id ? { ...lead, ...data } : lead
        )
      );
      return;
    }

    // Modo creación: genera id incremental y lo agrega al inicio
    // (los leads más recientes se muestran primero).
    const nextId =
      leads.length > 0 ? Math.max(...leads.map((lead) => lead.id)) + 1 : 1;

    const newLead: Lead = {
      ...data,
      id: nextId,
      fecha: "Hoy",
    };

    setLeads((prev) => [newLead, ...prev]);
  }

  function handleConfirmDelete() {
    if (!deletingLead) return;

    setLeads((prev) => prev.filter((lead) => lead.id !== deletingLead.id));
    setDeletingLead(null);
  }

  const hasLeads = leads.length > 0;
  const hasResults = filteredLeads.length > 0;

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md mt-8 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-pink-600">👥 Leads</h2>

          <button
            onClick={handleOpenCreate}
            className="bg-pink-600 text-white px-5 py-2 rounded-xl hover:bg-pink-700 transition"
          >
            + Nuevo Lead
          </button>
        </div>

        <LeadFilters
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        <table className="w-full">
          <thead className="bg-pink-50">
            <tr>
              <th className="text-left p-4">Nombre</th>
              <th className="text-left p-4">Destino</th>
              <th className="text-left p-4">Estado</th>
              <th className="text-left p-4">Fecha</th>
              <th className="text-left p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {!hasLeads ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">
                  Todavía no tienes leads. Crea el primero con &quot;+ Nuevo Lead&quot;.
                </td>
              </tr>
            ) : !hasResults ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">
                  No encontramos leads que coincidan con tu búsqueda o filtro.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <LeadRow
                  key={lead.id}
                  lead={lead}
                  onEdit={handleOpenEdit}
                  onDelete={setDeletingLead}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <LeadModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveLead}
        leadToEdit={editingLead}
      />

      <ConfirmDialog
        open={deletingLead !== null}
        title="¿Eliminar este lead?"
        description={
          deletingLead
            ? `Se eliminará a ${deletingLead.nombre} de tu lista de leads. Esta acción no se puede deshacer.`
            : undefined
        }
        confirmLabel="Eliminar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingLead(null)}
      />
    </>
  );
}
