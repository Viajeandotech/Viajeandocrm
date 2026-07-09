type StatCardProps = {
  title: string;
  value: string;
  icon: string;
};

export default function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 text-gray-500 text-sm">
        {title}
      </h3>

      <p className="text-3xl font-bold text-pink-600 mt-2">
        {value}
      </p>
    </div>
  );
}