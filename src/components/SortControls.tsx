"use client";

// Simple SVG arrow components
const ChevronUpIcon = ({ className }: { className: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 15l7-7 7 7"
    />
  </svg>
);

const ChevronDownIcon = ({ className }: { className: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

export type SortField = "startDate" | "title";
export type SortDirection = "asc" | "desc";

interface SortControlsProps {
  sortBy: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField, direction: SortDirection) => void;
}

export default function SortControls({
  sortBy,
  sortDirection,
  onSortChange,
}: SortControlsProps) {
  const handleSort = (field: SortField) => {
    // If clicking the same field, toggle direction
    if (sortBy === field) {
      const newDirection = sortDirection === "asc" ? "desc" : "asc";
      onSortChange(field, newDirection);
    } else {
      // If clicking a different field, default to ascending
      onSortChange(field, "asc");
    }
  };

  const SortButton = ({
    field,
    label,
  }: {
    field: SortField;
    label: string;
  }) => {
    const isActive = sortBy === field;
    const isAsc = isActive && sortDirection === "asc";
    const isDesc = isActive && sortDirection === "desc";

    return (
      <button
        onClick={() => handleSort(field)}
        className={`flex items-center gap-2 px-4 py-2 rounded-md border transition-all duration-200 ${
          isActive
            ? "border-white bg-white/10 text-white"
            : "border-gray-600 text-gray-400 hover:border-gray-400 hover:text-gray-300"
        }`}
      >
        <span>{label}</span>
        <div className="flex flex-col">
          <ChevronUpIcon
            className={`w-3 h-3 ${isAsc ? "text-white" : "text-gray-600"}`}
          />
          <ChevronDownIcon
            className={`w-3 h-3 -mt-1 ${
              isDesc ? "text-white" : "text-gray-600"
            }`}
          />
        </div>
      </button>
    );
  };

  return (
    <div className="border border-white rounded-2xl p-6 shadow-md shadow-gray-500">
      <h3 className="text-lg font-semibold text-white mb-4">Sort events by:</h3>
      <div className="flex flex-wrap gap-3">
        <SortButton field="startDate" label="Start Date" />
        <SortButton field="title" label="Title" />
      </div>
    </div>
  );
}
