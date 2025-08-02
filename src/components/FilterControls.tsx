"use client";

export interface FilterOptions {
  eventType: "all" | "Online" | "In-Person";
  category: string;
  dateFrom: string;
  dateTo: string;
}

interface FilterControlsProps {
  filters: FilterOptions;
  onFiltersChange: (filters: Partial<FilterOptions>) => void;
  availableCategories: string[];
}

export default function FilterControls({
  filters,
  onFiltersChange,
  availableCategories,
}: FilterControlsProps) {
  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    onFiltersChange({ [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      eventType: "all",
      category: "all",
      dateFrom: "",
      dateTo: "",
    });
  };

  const hasActiveFilters =
    filters.eventType !== "all" ||
    filters.category !== "all" ||
    filters.dateFrom ||
    filters.dateTo;

  return (
    <div className="border border-white rounded-2xl p-6 shadow-md shadow-gray-500 lg:col-span-2">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">Filter events by:</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-400 hover:text-blue-300 underline"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Event Type Filter */}
        <div>
          <label
            htmlFor="eventType"
            className="block text-sm font-medium text-white mb-2"
          >
            Event Type
          </label>
          <select
            id="eventType"
            value={filters.eventType}
            onChange={(e) => handleFilterChange("eventType", e.target.value)}
            className="w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
          >
            <option value="all" className="bg-gray-800 text-white">
              All Types
            </option>
            <option value="Online" className="bg-gray-800 text-white">
              Online
            </option>
            <option value="In-Person" className="bg-gray-800 text-white">
              In-Person
            </option>
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-white mb-2"
          >
            Category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => handleFilterChange("category", e.target.value)}
            className="w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
          >
            <option value="all" className="bg-gray-800 text-white">
              All Categories
            </option>
            {availableCategories.map((category) => (
              <option
                key={category}
                value={category}
                className="bg-gray-800 text-white"
              >
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Date From Filter */}
        <div>
          <label
            htmlFor="dateFrom"
            className="block text-sm font-medium text-white mb-2"
          >
            From Date
          </label>
          <input
            id="dateFrom"
            type="date"
            value={filters.dateFrom}
            onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
            className="w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
          />
        </div>

        {/* Date To Filter */}
        <div>
          <label
            htmlFor="dateTo"
            className="block text-sm font-medium text-white mb-2"
          >
            To Date
          </label>
          <input
            id="dateTo"
            type="date"
            value={filters.dateTo}
            onChange={(e) => handleFilterChange("dateTo", e.target.value)}
            className="w-full p-2 border border-white bg-transparent text-white rounded-md focus:ring-2 focus:ring-white focus:border-transparent"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-sm text-gray-400">
            Active filters:{" "}
            {[
              filters.eventType !== "all" && `Type: ${filters.eventType}`,
              filters.category !== "all" && `Category: ${filters.category}`,
              filters.dateFrom &&
                `From: ${new Date(filters.dateFrom).toLocaleDateString()}`,
              filters.dateTo &&
                `To: ${new Date(filters.dateTo).toLocaleDateString()}`,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}
