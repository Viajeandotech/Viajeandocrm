import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-pink-600 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        🌸 Viajeando
      </h1>

      <nav className="flex flex-col gap-4">

        <Link
          href="/"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          🏠 Dashboard
        </Link>

        <Link
          href="/crm"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          👥 CRM
        </Link>

        <Link
          href="/marketing"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          📈 Marketing
        </Link>

        <Link
          href="/viajes"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          ✈️ Viajes
        </Link>

        <Link
          href="/finanzas"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          💰 Finanzas
        </Link>

        <Link
          href="/reportes"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          📊 Reportes
        </Link>

        <Link
          href="/configuracion"
          className="block hover:bg-pink-500 p-2 rounded-lg"
        >
          ⚙️ Configuración
        </Link>

      </nav>
    </aside>
  );
}