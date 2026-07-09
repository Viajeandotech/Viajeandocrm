"use client";

import { useState } from "react";
import LeadRow from "./LeadRow";
import NewLeadModal from "./NewLeadModal";

export default function LeadTable() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md mt-8 overflow-hidden">

        <div className="flex justify-between items-center p-6 border-b">

          <h2 className="text-2xl font-bold text-pink-600">
            👥 Leads
          </h2>

          <button
            onClick={() => setOpenModal(true)}
            className="bg-pink-600 text-white px-5 py-2 rounded-xl hover:bg-pink-700 transition"
          >
            + Nuevo Lead
          </button>

        </div>

        <table className="w-full">

          <thead className="bg-pink-50">

            <tr>
              <th className="text-left p-4">Nombre</th>
              <th className="text-left p-4">Destino</th>
              <th className="text-left p-4">Estado</th>
              <th className="text-left p-4">Fecha</th>
            </tr>

          </thead>

          <tbody>

            <LeadRow
              nombre="María Pérez"
              destino="Cartagena"
              estado="Nuevo"
              fecha="Hoy"
            />

            <LeadRow
              nombre="Ana Gómez"
              destino="Aruba"
              estado="Contactado"
              fecha="Ayer"
            />

            <LeadRow
              nombre="Lucía Torres"
              destino="Punta Cana"
              estado="Cotizado"
              fecha="03 Jul"
            />

            <LeadRow
              nombre="Fernanda Ruiz"
              destino="Cancún"
              estado="Interesada"
              fecha="01 Jul"
            />

          </tbody>

        </table>

      </div>

      <NewLeadModal
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}