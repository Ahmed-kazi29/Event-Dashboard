import { memo } from "react";
import { Event } from "@/types/event.types";
import EventCard from "./EventCard";
import EmptyState from "./EmptyState";

interface EventListProps {
  events: Event[];
  hasFilters: boolean;
  onEditEvent: (event: Event) => void;
  onDeleteEvent: (id: number) => void;
}

const EventList = memo(
  ({ events, hasFilters, onEditEvent, onDeleteEvent }: EventListProps) => {
    if (events.length === 0) {
      return <EmptyState hasFilters={hasFilters} />;
    }

    return (
      <div className="space-y-6">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onEdit={onEditEvent}
            onDelete={onDeleteEvent}
          />
        ))}
      </div>
    );
  }
);

EventList.displayName = "EventList";

export default EventList;
