import { useCallback } from "react";
import { useEvents } from "./useEvents";
import { Event } from "@/types/event.types";

export const useEventActions = () => {
  const { createEvent, editEvent, deleteEvent } = useEvents();

  const handleCreateEvent = useCallback(
    (eventData: Omit<Event, "id">) => {
      try {
        createEvent(eventData);
        return { success: true };
      } catch (error) {
        return {
          success: false as const,
          error:
            error instanceof Error ? error.message : "Failed to create event",
        };
      }
    },
    [createEvent]
  );

  const handleEditEvent = useCallback(
    (id: number, eventData: Partial<Omit<Event, "id">>) => {
      try {
        editEvent(id, eventData);
        return { success: true };
      } catch (error) {
        return {
          success: false as const,
          error:
            error instanceof Error ? error.message : "Failed to update event",
        };
      }
    },
    [editEvent]
  );

  const handleDeleteEvent = useCallback(
    (id: number) => {
      try {
        deleteEvent(id);
        return { success: true };
      } catch (error) {
        return {
          success: false as const,
          error:
            error instanceof Error ? error.message : "Failed to delete event",
        };
      }
    },
    [deleteEvent]
  );

  return {
    createEvent: handleCreateEvent,
    editEvent: handleEditEvent,
    deleteEvent: handleDeleteEvent,
  };
};
