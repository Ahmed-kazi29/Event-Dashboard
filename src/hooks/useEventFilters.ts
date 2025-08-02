import { useMemo } from "react";
import { FilterOptions } from "@/types/event.types";
import { DEFAULT_FILTERS } from "@/constants/events";

export const useEventFilters = (
  filters: FilterOptions,
  searchQuery: string
) => {
  const hasActiveFilters = useMemo(() => {
    return (
      filters.eventType !== DEFAULT_FILTERS.eventType ||
      filters.category !== DEFAULT_FILTERS.category ||
      Boolean(filters.dateFrom) ||
      Boolean(filters.dateTo) ||
      Boolean(searchQuery)
    );
  }, [filters, searchQuery]);

  const getFilterSummary = useMemo(() => {
    const activeFilters = [
      filters.eventType !== "all" && `Type: ${filters.eventType}`,
      filters.category !== "all" && `Category: ${filters.category}`,
      filters.dateFrom &&
        `From: ${new Date(filters.dateFrom).toLocaleDateString()}`,
      filters.dateTo && `To: ${new Date(filters.dateTo).toLocaleDateString()}`,
    ].filter(Boolean);

    return activeFilters.length > 0 ? activeFilters.join(", ") : null;
  }, [filters]);

  const clearAllFilters = useMemo(
    () => ({
      ...DEFAULT_FILTERS,
    }),
    []
  );

  return {
    hasActiveFilters,
    getFilterSummary,
    clearAllFilters,
  };
};
