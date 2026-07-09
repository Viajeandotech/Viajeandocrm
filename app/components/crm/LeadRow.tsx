type LeadRowProps = {
  nombre: string;
  destino: string;
  estado: string;
  fecha: string;
};

export default function LeadRow({
  nombre,
  destino,
  estado,
  fecha,
}: LeadRowProps) {
  return (
    <tr className="border-b hover:bg-pink-50 transition">
      <td className="p-4">{nombre}</td>
      <td className="p-4">{destino}</td>
      <td className="p-4">
        <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm">
          {estado}
        </span>
      </td>
      <td className="p-4">{fecha}</td>
    </tr>
  );
}