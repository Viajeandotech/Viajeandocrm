"use client";

import { LEAD_STATUSES, LeadStatus } from "@/app/constants/leadStatus";
import { SearchIcon } from "@/app/components/ui/icons";

export type StatusFilter = "Todos" | LeadStatus;

type LeadFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
};

const FILTERS: StatusFilter[] = ["Todos", ...LEAD_STATUSES];

export default function LeadFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}: LeadFiltersProps) {
  return (
    <div className="flex flex-col gap-4 border-b p-6 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-xs">
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por nombre, WhatsApp o destino"
          className="w-full rounded-xl border border-gray-300 py-2 pl-9 pr-4 text-sm outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => onStatusFilterChange(filter)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              statusFilter === filter
                ? "bg-pink-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
