export type EventType = "Online" | "In-Person";

export interface Event {
  id: number;
  title: string;
  description: string;
  eventType: EventType;
  location?: string; // optional if eventType is Online
  eventLink?: string; // optional if eventType is In-Person
  startDateTime: string;
  endDateTime: string;
  category: string;
  organizer: string; // the user who created the event
}

export type SortField = "startDate" | "title";
export type SortDirection = "asc" | "desc";

export interface FilterOptions {
  eventType: "all" | "Online" | "In-Person";
  category: string;
  dateFrom: string;
  dateTo: string;
}

export interface EventContextType {
  events: Event[];
  filteredAndSortedEvents: Event[];
  searchQuery: string;
  sortBy: SortField;
  sortDirection: SortDirection;
  filters: FilterOptions;
  availableCategories: string[];
  setSearchQuery: (query: string) => void;
  setSorting: (field: SortField, direction: SortDirection) => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
  createEvent: (event: Omit<Event, "id">) => void;
  deleteEvent: (id: number) => void;
  editEvent: (id: number, updatedEvent: Partial<Omit<Event, "id">>) => void;
  getEventById: (id: number) => Event | undefined;
  checkTimeOverlap: (
    startDateTime: string,
    endDateTime: string,
    excludeId?: number
  ) => boolean;
  loading: boolean;
}
