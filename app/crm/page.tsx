import Sidebar from "../components/layout/Sidebar";
import LeadTable from "../components/crm/LeadTable";

export default function CRMPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 bg-pink-50 p-10">
        <h1 className="text-4xl font-bold text-pink-600">
          👥 CRM
        </h1>

        <p className="mt-3 text-gray-600">
          Administra todos los leads de Viajeando.
        </p>

        <LeadTable />
      </main>
    </div>
  );
}