import { memo } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddEvent: () => void;
}

const SearchBar = memo(
  ({ searchQuery, onSearchChange, onAddEvent }: SearchBarProps) => (
    <section className="w-full max-w-4xl mx-auto p-6 rounded-2xl border border-white shadow-md shadow-gray-500 mb-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Search events by title or description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="flex-shrink-0">
          <Button onClick={onAddEvent} className="w-full sm:w-auto">
            Add Event
          </Button>
        </div>
      </div>
    </section>
  )
);

SearchBar.displayName = "SearchBar";

export default SearchBar;
