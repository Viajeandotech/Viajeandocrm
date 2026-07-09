type InputProps = {
  label: string;
  placeholder?: string;
  type?: string;
};

export default function Input({
  label,
  placeholder,
  type = "text",
}: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="
          border
          border-gray-300
          rounded-xl
          px-4
          py-3
          outline-none
          focus:border-pink-500
          focus:ring-2
          focus:ring-pink-200
          transition
        "
      />
    </div>
  );
}