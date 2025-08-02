import { memo } from "react";

interface EmptyStateProps {
  hasFilters: boolean;
}

const EmptyState = memo(({ hasFilters }: EmptyStateProps) => (
  <div className="text-center py-12">
    <div className="border border-white rounded-2xl p-8 shadow-md shadow-gray-500">
      <p className="text-gray-400">
        {hasFilters
          ? "No events found matching your criteria. Try adjusting your filters."
          : "No events found. Create your first event to get started!"}
      </p>
    </div>
  </div>
));

EmptyState.displayName = "EmptyState";

export default EmptyState;
