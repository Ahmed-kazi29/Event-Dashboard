import { memo } from "react";
import { useEventFilters } from "@/hooks/useEventFilters";
import { FilterOptions } from "@/types/event.types";

interface EventHeaderProps {
  filteredCount: number;
  totalCount: number;
  filters: FilterOptions;
  searchQuery: string;
  onClearFilters: () => void;
}

const EventHeader = memo(
  ({
    filteredCount,
    totalCount,
    filters,
    searchQuery,
    onClearFilters,
  }: EventHeaderProps) => {
    const { hasActiveFilters } = useEventFilters(filters, searchQuery);
    const showTotalCount = hasActiveFilters && filteredCount !== totalCount;

    return (
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">
          Events ({filteredCount}
          {showTotalCount && ` of ${totalCount}`})
        </h2>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-400 hover:text-blue-300 underline"
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }
);

EventHeader.displayName = "EventHeader";

export default EventHeader;
