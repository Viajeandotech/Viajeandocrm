import Sidebar from "./components/layout/Sidebar";
import StatCard from "./components/dashboard/StatCard";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 bg-pink-50 p-10">
        <h1 className="text-4xl font-bold text-pink-600">
          Bienvenida, Nataly 👋
        </h1>

        <p className="mt-3 text-gray-600">
          Este será el centro de control de Viajeando.
        </p>

        <div className="grid grid-cols-4 gap-6 mt-10">
          <StatCard
            title="Leads"
            value="245"
            icon="👩‍💻"
          />

          <StatCard
            title="Ventas"
            value="18"
            icon="💰"
          />

          <StatCard
            title="Viajes"
            value="6"
            icon="✈️"
          />

          <StatCard
            title="Facturación"
            value="S/ 28,450"
            icon="📈"
          />
        </div>
      </main>
    </div>
  );
}