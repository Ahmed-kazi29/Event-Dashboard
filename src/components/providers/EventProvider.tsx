"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
} from "react";
import {
  Event,
  EventContextType,
  SortField,
  SortDirection,
  FilterOptions,
} from "@/types/event.types";
import { URLManager } from "@/utils/urlManager";
import { checkTimeOverlap } from "@/utils/date";
import { STORAGE_KEYS, DEFAULT_FILTERS } from "@/constants/events";
import { useDebounce } from "@/hooks/useDebounce";

const EventContext = createContext<EventContextType | undefined>(undefined);

export const useEventContext = () => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error("useEventContext must be used within an EventProvider");
  }
  return context;
};

interface EventProviderProps {
  children: React.ReactNode;
}

export default function EventProvider({ children }: EventProviderProps) {
  const [events, setEvents] = useState<Event[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("startDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [filters, setFiltersState] = useState<FilterOptions>(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  // Debounce the search input with 300ms delay
  const searchQuery = useDebounce(searchInput, 300);

  // Load events from localStorage and URL params on mount
  useEffect(() => {
    try {
      // Load events from localStorage
      const storedEvents = localStorage.getItem(STORAGE_KEYS.EVENTS);
      if (storedEvents) {
        const parsedEvents = JSON.parse(storedEvents);
        setEvents(parsedEvents);
      }

      // Load URL parameters
      const urlParams = URLManager.getQueryParams();
      setSearchInput(urlParams.search || "");
      setSortBy(urlParams.sortBy || "startDate");
      setSortDirection(urlParams.sortDirection || "asc");
      setFiltersState({
        eventType: urlParams.eventType || DEFAULT_FILTERS.eventType,
        category: urlParams.category || DEFAULT_FILTERS.category,
        dateFrom: urlParams.dateFrom || DEFAULT_FILTERS.dateFrom,
        dateTo: urlParams.dateTo || DEFAULT_FILTERS.dateTo,
      });

      setIsInitialized(true);
    } catch (error) {
      console.error("Error loading events from localStorage:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sync events to localStorage whenever events change
  const syncToLocalStorage = (updatedEvents: Event[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(updatedEvents));
    } catch (error) {
      console.error("Error saving events to localStorage:", error);
    }
  };

  const handleTimeOverlapCheck = (
    startDateTime: string,
    endDateTime: string,
    excludeId?: number
  ): boolean => {
    return checkTimeOverlap(startDateTime, endDateTime, events, excludeId);
  };

  const createEvent = (eventData: Omit<Event, "id">) => {
    if (
      handleTimeOverlapCheck(eventData.startDateTime, eventData.endDateTime)
    ) {
      throw new Error("Event time overlaps with an existing event");
    }

    const newEvent: Event = {
      ...eventData,
      id: events.length > 0 ? Math.max(...events.map((e) => e.id)) + 1 : 1,
    };

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    syncToLocalStorage(updatedEvents);
  };

  // Delete an event by id
  const deleteEvent = (id: number) => {
    const updatedEvents = events.filter((event) => event.id !== id);
    setEvents(updatedEvents);
    syncToLocalStorage(updatedEvents);
  };

  const editEvent = (
    id: number,
    updatedEventData: Partial<Omit<Event, "id">>
  ) => {
    const existingEvent = events.find((event) => event.id === id);
    if (!existingEvent) return;

    if (updatedEventData.startDateTime || updatedEventData.endDateTime) {
      const startDateTime =
        updatedEventData.startDateTime || existingEvent.startDateTime;
      const endDateTime =
        updatedEventData.endDateTime || existingEvent.endDateTime;

      if (handleTimeOverlapCheck(startDateTime, endDateTime, id)) {
        throw new Error("Event time overlaps with an existing event");
      }
    }

    const updatedEvents = events.map((event) =>
      event.id === id ? { ...event, ...updatedEventData } : event
    );
    setEvents(updatedEvents);
    syncToLocalStorage(updatedEvents);
  };

  // Get event by id
  const getEventById = (id: number): Event | undefined => {
    return events.find((event) => event.id === id);
  };

  // Get available categories from events
  const availableCategories = useMemo(() => {
    const categories = Array.from(
      new Set(events.map((event) => event.category))
    );
    return categories.sort();
  }, [events]);

  // Apply search, filter, and sort logic
  const filteredAndSortedEvents = useMemo(() => {
    let filtered = events;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply event type filter
    if (filters.eventType !== "all") {
      filtered = filtered.filter(
        (event) => event.eventType === filters.eventType
      );
    }

    // Apply category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(
        (event) => event.category === filters.category
      );
    }

    // Apply date range filter
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter(
        (event) => new Date(event.startDateTime) >= fromDate
      );
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999); // Include the entire day
      filtered = filtered.filter(
        (event) => new Date(event.startDateTime) <= toDate
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;

      if (sortBy === "startDate") {
        const dateA = new Date(a.startDateTime);
        const dateB = new Date(b.startDateTime);
        comparison = dateA.getTime() - dateB.getTime();
      } else if (sortBy === "title") {
        comparison = a.title.localeCompare(b.title);
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [events, searchQuery, filters, sortBy, sortDirection]);

  // Update URL when search/sort/filter changes (only after initial load)
  useEffect(() => {
    if (!isInitialized) return;
    URLManager.updateSearch(searchQuery);
  }, [searchQuery, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    URLManager.updateSort(sortBy, sortDirection);
  }, [sortBy, sortDirection, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    URLManager.updateFilters(filters);
  }, [filters, isInitialized]);

  // Handler functions
  const handleSetSearchInput = (query: string) => {
    setSearchInput(query);
  };

  const handleSetSorting = (field: SortField, direction: SortDirection) => {
    setSortBy(field);
    setSortDirection(direction);
  };

  const handleSetFilters = (newFilters: Partial<FilterOptions>) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }));
  };

  const contextValue: EventContextType = {
    events,
    filteredAndSortedEvents,
    searchQuery: searchInput, // Provide immediate input value for UI
    sortBy,
    sortDirection,
    filters,
    availableCategories,
    setSearchQuery: handleSetSearchInput,
    setSorting: handleSetSorting,
    setFilters: handleSetFilters,
    createEvent,
    deleteEvent,
    editEvent,
    getEventById,
    checkTimeOverlap: handleTimeOverlapCheck,
    loading,
  };

  return (
    <EventContext.Provider value={contextValue}>
      {children}
    </EventContext.Provider>
  );
}
