"use client";
import { useState, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import { useEvents } from "@/hooks/useEvents";
import { useEventActions } from "@/hooks/useEventActions";
import { useEventFilters } from "@/hooks/useEventFilters";
import { Event } from "@/types/event.types";

import {
  Modal,
  DashboardSkeleton,
  SearchBarSkeleton,
  ControlsSkeleton,
  EventHeaderSkeleton,
  EventListSkeleton,
} from "@/components/ui";

// Dynamic imports with SSR disabled for client-side components
const EventForm = dynamic(() => import("@/components/EventForm"), {
  ssr: false,
  loading: () => (
    <div className="space-y-4">
      <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
      <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
      <div className="animate-pulse bg-gray-800 rounded h-20 w-full"></div>
      <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
    </div>
  ),
});

const SortControls = dynamic(() => import("@/components/SortControls"), {
  ssr: false,
  loading: () => (
    <div className="space-y-2">
      <div className="animate-pulse bg-gray-800 rounded h-5 w-20"></div>
      <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
    </div>
  ),
});

const FilterControls = dynamic(() => import("@/components/FilterControls"), {
  ssr: false,
  loading: () => (
    <div className="space-y-2">
      <div className="animate-pulse bg-gray-800 rounded h-5 w-24"></div>
      <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
    </div>
  ),
});

const SearchBar = dynamic(() => import("./SearchBar"), {
  ssr: false,
  loading: () => <SearchBarSkeleton />,
});

const EventHeader = dynamic(() => import("./EventHeader"), {
  ssr: false,
  loading: () => <EventHeaderSkeleton />,
});

const EventList = dynamic(() => import("./EventList"), {
  ssr: false,
  loading: () => <EventListSkeleton />,
});

const EventDashboard = () => {
  const {
    events,
    filteredAndSortedEvents,
    searchQuery,
    sortBy,
    sortDirection,
    filters,
    availableCategories,
    setSearchQuery,
    setSorting,
    setFilters,
    loading,
  } = useEvents();

  const { deleteEvent } = useEventActions();
  const { hasActiveFilters, clearAllFilters } = useEventFilters(
    filters,
    searchQuery
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<Event | undefined>();

  const handleAddEvent = useCallback(() => {
    setEventToEdit(undefined);
    setIsModalOpen(true);
  }, []);

  const handleEditEvent = useCallback((event: Event) => {
    setEventToEdit(event);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEventToEdit(undefined);
  }, []);

  const handleDeleteEvent = useCallback(
    (id: number) => {
      deleteEvent(id);
    },
    [deleteEvent]
  );

  const handleClearFilters = useCallback(() => {
    setSearchQuery("");
    setFilters(clearAllFilters);
  }, [setSearchQuery, setFilters, clearAllFilters]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto p-4">
        <div className="w-full max-w-6xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold">Event Management</h1>
          </header>

          <Suspense fallback={<SearchBarSkeleton />}>
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onAddEvent={handleAddEvent}
            />
          </Suspense>

          <main className="space-y-6">
            <Suspense fallback={<ControlsSkeleton />}>
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <SortControls
                  sortBy={sortBy}
                  sortDirection={sortDirection}
                  onSortChange={setSorting}
                />
                <FilterControls
                  filters={filters}
                  onFiltersChange={setFilters}
                  availableCategories={availableCategories}
                />
              </section>
            </Suspense>

            <Suspense fallback={<EventHeaderSkeleton />}>
              <EventHeader
                filteredCount={filteredAndSortedEvents.length}
                totalCount={events.length}
                filters={filters}
                searchQuery={searchQuery}
                onClearFilters={handleClearFilters}
              />
            </Suspense>

            <Suspense fallback={<EventListSkeleton />}>
              <EventList
                events={filteredAndSortedEvents}
                hasFilters={hasActiveFilters}
                onEditEvent={handleEditEvent}
                onDeleteEvent={handleDeleteEvent}
              />
            </Suspense>
          </main>

          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            title={eventToEdit ? "Edit Event" : "Add New Event"}
          >
            <Suspense
              fallback={
                <div className="space-y-4">
                  <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
                  <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
                  <div className="animate-pulse bg-gray-800 rounded h-20 w-full"></div>
                  <div className="animate-pulse bg-gray-800 rounded h-10 w-full"></div>
                </div>
              }
            >
              <EventForm onClose={handleCloseModal} eventToEdit={eventToEdit} />
            </Suspense>
          </Modal>
        </div>
      </div>
    </div>
  );
};

export default EventDashboard;
